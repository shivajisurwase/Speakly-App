import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  borderColor: string;
  gradient: string;
  textColor: string;
  footerIcon?: LucideIcon;
  footerText?: string;
}

export const StatCard = ({
  title,
  value,
  icon: Icon,
  borderColor,
  gradient,
  textColor,
  footerIcon: FooterIcon,
  footerText,
}: StatCardProps) => {
  return (
    <Card
      className={`border-l-4 ${borderColor} ${gradient} hover:shadow-lg transition-all duration-300`}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-ink">
          {title}
        </CardTitle>
        <Icon className={`h-5 w-5 ${textColor}`} />
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-semibold ${textColor}`}>{value}</div>
        {footerText && FooterIcon && (
          <p className={`text-xs ${textColor} flex items-center mt-1`}>
            <FooterIcon className="h-3 w-3 mr-1" />
            {footerText}
          </p>
        )}
      </CardContent>
    </Card>
  );
};
