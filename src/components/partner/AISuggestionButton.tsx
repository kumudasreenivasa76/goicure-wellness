import { Button } from "@/components/ui/button";
import { Wand2, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface AISuggestionButtonProps {
  onClick: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  size?: "sm" | "default" | "icon";
  className?: string;
  tooltip?: string;
}

const AISuggestionButton = ({
  onClick,
  isLoading = false,
  disabled = false,
  size = "sm",
  className = "",
  tooltip = "Generate with AI",
}: AISuggestionButtonProps) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              type="button"
              variant="outline"
              size={size}
              onClick={onClick}
              disabled={disabled || isLoading}
              className={`gap-1.5 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/30 hover:border-primary/50 hover:bg-primary/20 text-primary ${className}`}
            >
              {isLoading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Wand2 className="h-3.5 w-3.5" />
              )}
              {size !== "icon" && (
                <span className="text-xs font-medium">
                  {isLoading ? "Generating..." : "AI Suggest"}
                </span>
              )}
            </Button>
          </motion.div>
        </TooltipTrigger>
        <TooltipContent side="top">
          <p className="text-xs">{tooltip}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default AISuggestionButton;
