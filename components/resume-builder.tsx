"use client"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ResumeDownload } from "./resume-download"
export function ResumeBuilder({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent>
    <DialogHeader><DialogTitle>Current Resume</DialogTitle></DialogHeader>
    <p className="text-muted-foreground">Download my latest resume, including experience, education, skills, and projects.</p>
    <ResumeDownload />
  </DialogContent></Dialog>
}
