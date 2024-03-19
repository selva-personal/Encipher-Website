'use client'

import { Result, Button } from 'antd';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function NotFoundPage() {
 

  return (
   <div>
     <Result
      status="404"
      title="404"
      subTitle="OPPS! PAGE NOT FOUND"
    //   extra={<Button type="primary" onClick={() => router.push('/')}>Back Home</Button>}
    />
   <Link href="/home" style={{display:"flex", justifyContent:"center", alignItems:"center"}}>Go to Home Page </Link>
   </div>
    
  );
}
