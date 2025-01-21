import React from "react";

const BasicRequirement = () => {
  return (
    <div className="w-full bg-bg-secondary flex flex-col items-start gap-4 rounded-xl px-5 mb-10">
      <p className="text-lg font-semibold text-black bg-white p-2 rounded-b-xl">
        Basic Requirements
      </p>
      <p className=" text-lg text-white">
        <span className="font-semibold">Qualification Criteria: </span>
        Applicants must demonstrate a strong credit profile, including
        sufficient income and assets to support existing debt obligations and
        the requested loan amount. At Sovefi, we believe in a competitive market
        and maximizing customer value, thereby driving interest rates low.
      </p>
      <p className=" text-lg text-white mb-5">
        <span className="font-semibold">Approval Process: </span> Upon
        successful application approval, applicants are required to provide a
        valid Visa or MasterCard credit card for verification purposes. Please
        note that no charges will be applied to this card; it is solely for
        identity verification prior to the disbursement of loan proceeds.
      </p>
    </div>
  );
};

export default BasicRequirement;
