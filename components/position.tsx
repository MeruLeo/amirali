"use client";

import { Chip } from "@heroui/chip";

export const Position = ({
  title,
  isActive,
}: {
  title: string;
  isActive: boolean;
}) => {
  return (
    <li className="border bg-thired border-border bg-secondary-foreground gap-4 rounded-full flex items-center p-1 pr-2 justify-between">
      <span className="text-lg text-secondary">{title}</span>
      <Chip variant="dot" color={isActive ? "success" : "warning"} size="lg">
        {isActive ? "آماده به کار" : "درحال یادگیری"}
      </Chip>
    </li>
  );
};
