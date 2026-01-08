import { connectDB } from "@/lib/db";

export async function GET() {
  try {
    const connection = await connectDB();
    const [rows] = await connection.execute("SELECT * FROM faqs ORDER BY id DESC");
    return Response.json(rows);
  } catch (error) {
    console.error("Error fetching FAQs:", error);
    return Response.json({ message: "Error fetching FAQs" }, { status: 500 });
  }
}
