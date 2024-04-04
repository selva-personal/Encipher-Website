"use client";
import { useEffect } from "react";

export default function Demo() {
  useEffect(() => {
    window.open("https://cogentai.encipherhealth.com/login", "_self");
  }, []);

  return <></>;
}
