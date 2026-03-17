import React from "react";
import Wripper from "../Wripper";

const Girder = () => {
  return (
    <Wripper>
      <h1 className="text-center text-4xl font-medium pt-8 pb-3">
        Top Certifications
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 p-8">
        {/* Image 1 */}
        <div className="bg-gray-950 h-40 flex items-center justify-center rounded-lg p-6 overflow-hidden">
          <img
            src="https://www.examcollection.com/design/img/cert/microsoft-certified-azure-administrator-associate.png"
            alt=""
            className="object-contain w-full h-full"
          />
        </div>

        {/* Image 2 */}
        <div className="bg-gray-950 h-40 flex items-center justify-center rounded-lg p-6 overflow-hidden">
          <img
            src="https://www.examcollection.com/design/img/cert/comptia-security-plus.png"
            alt=""
            className="object-contain w-full h-full"
          />
        </div>

        {/* Image 3 */}
        <div className="bg-gray-950 h-40 flex items-center justify-center rounded-lg p-6 overflow-hidden">
          <img
            src="https://www.examcollection.com/design/img/cert/ccnp-enterprise.png"
            alt=""
            className="object-contain w-full h-full"
          />
        </div>

        {/* Image 4 */}
        <div className="bg-gray-950 h-40 flex items-center justify-center rounded-lg p-6 overflow-hidden">
          <img
            src="https://www.examcollection.com/design/img/cert/ccna.png"
            alt=""
            className="object-contain w-full h-full"
          />
        </div>
      </div>
    </Wripper>
  );
};

export default Girder;