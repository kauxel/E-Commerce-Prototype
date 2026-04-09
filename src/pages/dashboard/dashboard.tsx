import { Box, Button, Card, CardContent, Grid, Tab, Tabs, Typography, useMediaQuery } from "@mui/material"
import { UseScroll } from "../../hooks/use_scroll";
import theme from "../../theme/theme";
import { Verified } from "@mui/icons-material";
import TopContentDesktop from "./top_content_desktop";
import TopContentMobile from "./top_content_mobile";

const Dashboard = () => {

    const isMd = useMediaQuery(theme.breakpoints.up("md"));

    const xAxisSubheader = 75; // Sesuaikan dengan tinggi header utama
    const viewportHeight = window.innerHeight;
    const { show } = UseScroll({ xAxis: xAxisSubheader + viewportHeight });

    const showScroll = {
        transform: show ? "translateY(0)" : "translateY(-500%)",
        transition: "transform 0.5s ease-in-out",
    }

    return (
        <Grid container direction="column" alignItems="center" justifyContent="flex"
            sx={{
                paddingX: 2,
                paddingY: 3,
                gap: 2
            }}
        >
            {isMd ? <TopContentDesktop /> : <TopContentMobile />}
            {/* Sticky Subheader */}
            <Grid size={12}
                sx={{
                    position: "sticky",
                    top: xAxisSubheader,
                    zIndex: 1000,
                    backgroundColor: "yellow",
                    padding: 2,
                    borderBottom: "1px solid #ddd",
                    ...(isMd ? showScroll : {})
                }}
            >
                <Button variant="text" onClick={() => console.log("For You")}>
                    For You
                </Button>
                <Button variant="text" startIcon={<Verified />} onClick={() => console.log("Mall")}>
                    Mall
                </Button>
                <Button variant="text" onClick={() => console.log("Produk Incaranmu")}>
                    Produk Incaranmu
                </Button>

            </Grid>
            <div>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>

            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography><Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>

            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography><Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            <Typography variant="h4" align="center" sx={{ marginTop: 4 }}>
                Selamat Datang di Dashboard
            </Typography>
            </div>

        </Grid>
    )
}

export default Dashboard