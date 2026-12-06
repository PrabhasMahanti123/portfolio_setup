import { Button } from "@/components/ui/button"
import { FileText } from "lucide-react"
export function ResumeDownload() {
  return <Button asChild className="gap-2"><a href="/Prabhas_Naidu_GenAI_Resume.pdf" download><FileText className="h-4 w-4" />Download Resume PDF</a></Button>
}
