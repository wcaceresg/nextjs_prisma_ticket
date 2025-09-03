import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { ticketSchema } from "@/lib/schemas/ticket.schema";
import { z } from "zod";
export async function GET(request: Request) {
  //return new Response("Hello");   
  try {
    const tickets=await prisma.ticket.findMany();
    return NextResponse.json(tickets);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {title,description,status,assignedTo}=ticketSchema.parse(body);
    //cost {title,description,status,assignedTo} = await request.json();
     await prisma.ticket.create({ data: {title,description,status,assignedTo} });
    return NextResponse.json({message:"Ticket created successfully"});
  } catch (error:any) {
    if(error instanceof z.ZodError){
      return NextResponse.json({ error: error.message}, { status: 400 });
    }
    //console.error(error);
    return NextResponse.json({ error: error.message}, { status: 500 });
  }
}