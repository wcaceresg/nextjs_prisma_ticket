import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { ticketSchema } from "@/lib/schemas/ticket.schema";
interface Params{
    params:Promise<{id:string}>;

}
export async function GET(request: Request,{params}:Params) {
  try {
    const {id}=await params;
    const ticket=await prisma.ticket.findFirst({
        where:{id}
    });
    return NextResponse.json(ticket);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest,{params}:Params) {  
    try {
      const {id}=await params;
      const body = await request.json();
      const {title,description,status,assignedTo}=ticketSchema.parse(body);
      const ticket=await prisma.ticket.update({
        where:{id},
        data:{
            title,
            description,
            status,
            assignedTo
        }
      });
      return NextResponse.json(ticket);
    } catch (error) {
      console.error(error);
      return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function DELETE(request:NextRequest,{params}:Params) {  
    try {
      const {id}=await params;
     
      const ticket=await prisma.ticket.delete({
        where:{id}
      });
      return NextResponse.json({message:"Ticket deleted successfully"});
    } catch (error) {
      console.error(error);
      return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}