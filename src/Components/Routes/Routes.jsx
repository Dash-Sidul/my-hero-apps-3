import { createBrowserRouter } from "react-router-dom";
import Rout from "../Rout/Rout";
import HomeAndBanner from "../HomeAndBanner/HomeAndBanner";
import Apps from "../Apps/Apps";
import Installation from "../Installation/Installation";
import AppDetails from "../AppDetails/AppDetails";

export const router = createBrowserRouter([
    {
        path:'/',
        Component: Rout,
        children:[
            {
                index: true,
                loader: async () =>{
                    const res = await fetch("/appsData.json")
                    return res.json()
                },
                Component: HomeAndBanner,
            },
            {
                path: '/apps',
                loader: async () =>{
                    const res = await fetch("/appsData.json")
                    return res.json()
                },
                Component: Apps
            },
            {
                path: "/install",
                Component: Installation
            },
            {
                path:'/AppDetails/:id',
                loader: async () =>{
                    const res = await fetch("/appsData.json")
                    return res.json()
                },
                Component: AppDetails
            }
        ]
    }
])