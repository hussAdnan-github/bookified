 
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MicOff, Mic } from "lucide-react";

// import { getBookBySlug } from "@/lib/actions/book.actions";
import VapiControls from "@/components/VapiControls";
import UploadForm from "@/components/UploadForm";

export default async function BookDetailsPage() {
  // const { userId } = await auth();

  // if (!userId) {
  //   redirect("/sign-in");
  // }

  // const { slug } = await params;
  // const result = await getBookBySlug(slug);

  // if (!result.success || !result.data) {
  //   redirect("/");
  // }

  // const book = result.data;

  return (
    <div className="book-page-container">
     <UploadForm />
    </div>
  );
}
