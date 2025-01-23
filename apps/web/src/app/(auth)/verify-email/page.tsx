"use client";

import { Suspense } from "react";
import VerifyEmail from "./components/VerifyEmail";

const Page = () => {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <VerifyEmail />
      </Suspense>
    </div>
  );
};

export default Page;