import { useState } from "react";
import { Navigate } from "../../Navigate";
import { Switch } from "antd";
import { PersonalDetails } from "./PersonalDetails";
import ShopService from "./ShopService";
import BarberTiming from "./BarberTiming";
import { ShopPhoto } from "./ShopPhoto";
import { useParams } from "react-router-dom";
import { useGetSingleBarberOwnerQuery } from "../redux/api/manageApi";
import { CgSpinner } from "react-icons/cg";

export const BarberOwnerDetails = () => {
  const [selectedTab, setSelectedTab] = useState("personal");
  const { id } = useParams();
  const { data: singleBarber, isLoading, isError} = useGetSingleBarberOwnerQuery(id);

  if (isLoading) {
    return (
      <>
        <div className="bg-white p-3 h-[87vh]">
          <div>
            <Navigate title={"Clients > Barber Time"}></Navigate>
          </div>
          <div className="flex gap-2 items-center">
            <CgSpinner className="animate-spin text-blue-600" size={24}/>
            <h1>Fetching...</h1>
          </div>
        </div>
      </>
    );
  }

  if(!isLoading && isError){
    return <h1>Something Went Wrong</h1>
  }

  if(!isLoading && !isError && !singleBarber?.data){
    return <h1>Barber owner not found</h1>
  }

  return (
    <div className="bg-white p-3 h-[87vh]">
      <div>
        <Navigate title={"Clients > Barber Time"}></Navigate>
      </div>
      <div className="">
        <div className="flex border-b border-gray-400">
          <div
            onClick={() => setSelectedTab("personal")}
            className={` py-2.5   cursor-pointer ${
              selectedTab === "personal"
                ? "border-b border-[#D17C51] text-[#D17C51]  "
                : " "
            }`}
          >
            <div className="flex justify-between px-5">
              <span className="flex gap-2">Personal details</span>
            </div>
          </div>
          <div
            onClick={() => setSelectedTab("shop")}
            className={` py-2.5  cursor-pointer ${
              selectedTab === "shop"
                ? "border-b border-[#D17C51] text-[#D17C51] "
                : " "
            }`}
          >
            <div className="flex justify-between px-5 ">
              <span className="flex gap-2">Shop Services</span>
            </div>
          </div>

          <div
            onClick={() => setSelectedTab("barber")}
            className={` py-2.5  cursor-pointer ${
              selectedTab === "barber"
                ? "border-b border-[#D17C51] text-[#D17C51] "
                : " "
            }`}
          >
            <div className="flex justify-between px-5 ">
              <span className="flex gap-2">Barber timings</span>
            </div>
          </div>

          <div
            onClick={() => setSelectedTab("photo")}
            className={` py-2.5  cursor-pointer ${
              selectedTab === "photo"
                ? "border-b border-[#D17C51] text-[#D17C51] "
                : " "
            }`}
          >
            <div className="flex justify-between px-5 ">
              <span className="flex gap-2">Shop Photos</span>
            </div>
          </div>
        </div>
      </div>

      <div className="">
        {selectedTab === "personal" && (
          <div>
            <PersonalDetails singleBarber={singleBarber}></PersonalDetails>
          </div>
        )}
        {selectedTab === "shop" && (
          <div>
            <ShopService singleBarber={singleBarber}></ShopService>
          </div>
        )}

        {selectedTab === "barber" && (
          <div>
            <BarberTiming singleBarber={singleBarber}></BarberTiming>
          </div>
        )}

        {selectedTab === "photo" && (
          <div>
            <ShopPhoto singleBarber={singleBarber}></ShopPhoto>
          </div>
        )}
      </div>
    </div>
  );
};
