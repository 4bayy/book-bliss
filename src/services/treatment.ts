import { TreatmentCategoryResponse, TreatmentResponse } from "@/types/Treatment";
import  { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


const apiurl = import.meta.env.VITE_API_URL;


console.log("API URL:", apiurl); // Debugging line to check the API URL being used



//builder.query()     // GET requests
// builder.mutation()  // POST, PUT, DELETE




export const treatmentApi = createApi({
  reducerPath: "treatmentApi",

  baseQuery: fetchBaseQuery({ baseUrl: apiurl }), 
    endpoints: (builder) => ({
        getTreatmentsCategory: builder.query<TreatmentCategoryResponse, void>({
            query: () => "/TreatmentCategory",
        }),

        getAllTreatments : builder.query<TreatmentResponse[], void>({
            query: () => "/Treatment",
        })
    }),

})


export const { 
    useGetTreatmentsCategoryQuery,
    useGetAllTreatmentsQuery

 } = treatmentApi;