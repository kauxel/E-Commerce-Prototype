import { Outlet } from "react-router-dom"
import HeaderMobile from "../components/navigations/headers/HeaderMobile"
import { Box, Grid, useMediaQuery, useTheme } from "@mui/material"
import HeaderWeb from "../components/navigations/headers/HeaderWeb"
import SideBar from "../components/navigations/Sidebar"
import BottomNavigation from "../components/navigations/footers/BottomNavigation"
import Footer from "../components/navigations/footers/Footer"

const MainLayout = () => {
    const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    return (
        <Grid container direction="column" position={"relative"}
        >
            {isMobile ? <HeaderMobile /> : <HeaderWeb />}
            <Box sx={{ height: "80px" }} />
            {!isMobile && <SideBar />}
            <Outlet />
            {isMobile ? <BottomNavigation/> : <Footer/>}
        </Grid>
    )
}

export default MainLayout