import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ message: "All fields are required" }, { status: 400 });
    }

    // Check if user already exists in Supabase
    const { data: existingUser, error: fetchError } = await supabase
      .from('users')
      .select('email')
      .eq('email', email)
      .single();

    if (existingUser) {
      return NextResponse.json({ message: "Email already exists" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user into Supabase
    const { data: newUser, error: insertError } = await supabase
      .from('users')
      .insert([
        { name, email, password: hashedPassword, role: 'student' }
      ])
      .select('id, email, name')
      .single();

    if (insertError) {
      throw insertError;
    }

    return NextResponse.json({ 
      message: "User registered successfully", 
      user: newUser 
    }, { status: 201 });

  } catch (error: any) {
    console.error("Registration Error: ", error);
    return NextResponse.json({ 
      message: "An error occurred while registering the user.", 
      error: error.message 
    }, { status: 500 });
  }
}

