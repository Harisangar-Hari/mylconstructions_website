import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      firstName,
      lastName,
      email,
      interest,
      coverLetter,
      resumeUrl,
    } = body;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user:"mylconstruction245@gmail.com",
        pass:"jmzuduzaxszsgncd",
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: "mylconstruction245@gmail.com",
      subject: `New Job Application from ${firstName} ${lastName}`,
      html: `
        <h2>New Career Application</h2>

        <p><strong>First Name:</strong> ${firstName}</p>
        <p><strong>Last Name:</strong> ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Area of Interest:</strong> ${interest}</p>
        <p><strong>Resume URL:</strong> ${resumeUrl}</p>

        <h3>Cover Letter</h3>
        <p>${coverLetter}</p>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully",
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}