"use client";

import { Result } from "antd";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div>
      <Result
        status="404"
        title="404"
        subTitle="OPPS! PAGE NOT FOUND"
        //   extra={<Button type="primary" onClick={() => router.push('/')}>Back Home</Button>}
      />
      <Link
        href="/"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        Go to Home Page{" "}
      </Link>
    </div>
  );
}
