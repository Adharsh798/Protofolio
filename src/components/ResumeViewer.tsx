import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface ResumeViewerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ResumeViewer = ({ open, onOpenChange }: ResumeViewerProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-[90vw] h-[85vh] p-0 overflow-hidden">
        <DialogHeader className="p-4 pb-0">
          <DialogTitle className="font-heading">Resume</DialogTitle>
        </DialogHeader>
        <div className="flex-1 p-4 pt-2 h-full">
          <iframe
            src="/AdharshResume.pdf"
            className="w-full h-[calc(85vh-80px)] rounded-lg border border-border"
            title="Resume"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ResumeViewer;
