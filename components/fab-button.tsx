"use client";

import Link from "next/link";
import { siteContent } from "@/content/site-content";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

interface FabButtonProps {
  size?: number;
  iconSize?: number;
  iconColor?: string;
  bgColor?: string;
}

export function FabButton({
  size = 48,
  iconSize = 28,
  iconColor = "#FFFFFF",
  bgColor = "#09763F",
}: FabButtonProps) {

  return (
    <Link
      target="_blank"
      href={`${siteContent.company.social.whatsapp}?text=Olá *${siteContent.company.nameComplete}*, gostaria de informações sobre consórcio.`}
      className="fixed right-5 bottom-5 z-50"
    >
      <div
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >

        <span
          className="absolute inset-0 rounded-full animate-[ping_2s_infinite] opacity-50"
          style={{ backgroundColor: bgColor }}
        ></span>

        <span
          className="relative z-10 flex items-center justify-center w-full h-full rounded-full hover:scale-110 transition"
          style={{ backgroundColor: bgColor }}
        >
          <WhatsAppIcon size={iconSize} color={iconColor} />
        </span>

      </div>
    </Link>
  );
}