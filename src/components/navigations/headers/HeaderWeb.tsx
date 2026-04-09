import { Box, Button, Divider, Grid, IconButton } from "@mui/material"
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SearchInput from "../../inputs/searchInput";
import UseLiveSearch from "../../../hooks/use_live_search";
import SideBar from "../Sidebar";
import { UseScroll } from "../../../hooks/use_scroll";

const HeaderWeb = () => {
    const search = UseLiveSearch();

    const handleCategory = () => {
        return (
            <>
                <SideBar />
            </>
        )
    }

    const show = UseScroll({}).show;

    return (
        <>
            <Grid container alignItems="center" justifyContent="space-between"
                sx={{
                    border: "1px solid #e0e0e0",
                    backgroundColor: "#fffffff7",
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 1000,
                    transform: show ? "translateY(0)" : "translateY(-100%)",
                    transition: "transform 0.3s ease-in-out",
                    paddingX: 3,
                    paddingY: 1,
                    borderRadius: 2,
                    marginBottom: 2
                }}>
                <Grid size={2}>
                    <Box
                        sx={{
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            color: "green"
                        }}>
                        E-Commerce
                    </Box>
                </Grid>
                <Grid size={1}
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center"
                    }}>
                    <Button variant="text" onPointerEnter={() => handleCategory()}>
                        Kategori
                    </Button>
                </Grid>
                <Grid size={5}>
                    <SearchInput
                        value={search.query}
                        onChange={(e) => search.setQuery(e.target.value)}
                    />
                </Grid>
                <Grid size={1}
                    sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        alignItems: "center"
                    }}>
                    <IconButton onClick={() => { console.log("Maill") }}>
                        <ShoppingCartIcon sx={{ color: 'action.active' }} />
                    </IconButton>
                </Grid>
                <Divider orientation="vertical" flexItem sx={{ margin: "0 16px" }} />
                <Grid size={2}
                    sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        alignItems: "center"
                    }}>
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: { xs: 0, sm: 2 }
                        }}>
                        <Button variant="outlined" onClick={() => console.log("Masuk")}>
                            Masuk
                        </Button>
                        <Button variant="contained" onClick={() => console.log("Daftar")}>
                            Daftar
                        </Button>
                    </Box>
                </Grid>
            </Grid>
        </>
    )
}

export default HeaderWeb