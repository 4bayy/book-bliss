import { TreatmentResponse } from "@/types/Treatment";
import { Clock, ArrowRight } from "lucide-react";

interface TreatmentCardProps {
  treatment: TreatmentResponse;
  onSelect: (treatment: TreatmentResponse) => void;
}

const TreatmentCard = ({ treatment, onSelect }: TreatmentCardProps) => {
  return (
    <div
      className="group bg-card rounded-[16px] shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden cursor-pointer"
      onClick={() => onSelect(treatment)}
    >
      {/* 🖼️ Image */}
      <div className="w-full h-40 overflow-hidden">
        <img
          src={treatment.imageUrl || "/placeholder.jpg"} // add this field in API
          alt={treatment.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col justify-between">
        <div>
          <span className="text-[11px] font-medium uppercase tracking-wider text-accent">
            {treatment.categoryName}
          </span>

          <h3 className="text-lg font-medium text-foreground mt-2 text-balance">
            {treatment.name}
          </h3>

          <p className="text-sm text-muted-foreground leading-relaxed mt-2 line-clamp-3">
            {treatment.description}
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-border/50">
          <div className="flex items-center gap-3 text-sm text-muted-foreground tabular-nums">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {treatment.duration} min
            </span>
            <span>•</span>
            <span className="font-medium text-foreground">
              ${treatment.price}
            </span>
          </div>

          <button
            className="flex items-center gap-1.5 text-[13px] font-medium text-primary hover:text-accent transition-colors duration-150"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(treatment);
            }}
          >
            Select
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-150" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TreatmentCard;