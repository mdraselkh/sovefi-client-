import React, { Suspense } from "react";
import LendingCommunity from "./components/LendingCommunity";

const page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LendingCommunity />
    </Suspense>
  );
};

export default page;
