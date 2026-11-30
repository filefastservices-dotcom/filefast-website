import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Appointment from "@/models/Appointment";
import { requireAdmin } from "@/lib/requireAdmin";

const ALLOWED_STATUSES = ["pending", "confirmed", "completed", "cancelled"];

export async function PUT(req, { params }) {
  const { id } = await params;
  const unauthorized = await requireAdmin(req);
  if (unauthorized) return unauthorized;

  if (!/^[a-f\d]{24}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid appointment reference." }, { status: 400 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid update." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Please submit a valid update." }, { status: 400 });
  }

  const keys = Object.keys(body);
  if (keys.length !== 1 || keys[0] !== "status" || !ALLOWED_STATUSES.includes(body.status)) {
    return NextResponse.json({ error: "Only a valid appointment status can be updated." }, { status: 400 });
  }

  try {
    await connectDB();
    const appointment = await Appointment.findByIdAndUpdate(
      id,
      { $set: { status: body.status } },
      { new: true, runValidators: true }
    );
    if (!appointment) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ appointment });
  } catch (error) {
    console.error("Appointment update failed:", error?.message || "Unknown error");
    return NextResponse.json({ error: "Unable to update this appointment." }, { status: 503 });
  }
}

export async function DELETE(req, { params }) {
  const { id } = await params;
  const unauthorized = await requireAdmin(req);
  if (unauthorized) return unauthorized;

  if (!/^[a-f\d]{24}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid appointment reference." }, { status: 400 });
  }

  try {
    await connectDB();
    const appointment = await Appointment.findByIdAndDelete(id);
    if (!appointment) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Appointment deletion failed:", error?.message || "Unknown error");
    return NextResponse.json({ error: "Unable to delete this appointment." }, { status: 503 });
  }
}
