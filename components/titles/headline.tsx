import React from "react";

export const Headline = ({
  title,
  icon,
}: {
  title: string;
  icon: React.ReactNode;
}) => {
  return (
    <span className="flex gap-1 bg-border p-1 rounded-full">
      <span className="bg-thired  text-accent p-2 rounded-full">{icon}</span>
      <span className="bg-thired  text-accent p-2 rounded-full">{title}</span>
      {/* <span className="bg-thired  text-accent p-2 rounded-full">{icon}</span> */}
    </span>
  );
};
