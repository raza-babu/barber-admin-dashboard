import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { message } from "antd";
import TagTypes from "../../../constant/tagType.constant";

const baseQuery = fetchBaseQuery({
  baseUrl: "https://backend.barberstime.com/api/v1",
  // baseUrl: "http://10.10.20.42:8080/api/v1",
  prepareHeaders: (headers, { getState }) => {
    const token = getState().logInUser.token;
    if (token) {
      headers.set("authorization", `${token}`);
    }
    return headers;
  },
});

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: async (args, api, extraOptions) => {
    const result = await baseQuery(args, api, extraOptions);
    if (result?.error?.status === 401 || result?.error?.status === 403) {
      localStorage.clear();
      message.error("Session Expired");
      window.location.href = "/login";
    }
    // if (result?.error?.status === 403) {
    //   localStorage.clear();
    //   message.error("Session Expired");
    //   window.location.href = "/login";
    // }
    return result;
  },
  tagTypes: Object.values(TagTypes),
  endpoints: () => ({}),
});
