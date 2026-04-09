import { Box, Grid, IconButton } from "@mui/material"
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SearchInput from "../../inputs/searchInput";
import UseLiveSearch from "../../../hooks/use_live_search";

const HeaderMobile = () => {
    const search = UseLiveSearch();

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
                    padding: 1,
                    borderRadius: 2,
                    marginBottom: 2
                }}>
                <Grid size={7}>
                    <SearchInput
                        value={search.query}
                        onChange={(e) => search.setQuery(e.target.value)}
                    />
                </Grid>
                <Grid size={4}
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
                        <IconButton onClick={() => { console.log("Maill") }}>
                            <MailOutlineIcon sx={{ color: 'action.active' }} />
                        </IconButton>
                        <IconButton onClick={() => { console.log("Notifications") }}>
                            <NotificationsIcon sx={{ color: 'action.active' }} />
                        </IconButton>
                        <IconButton onClick={() => { console.log("Shopping Cart") }}>
                            <ShoppingCartIcon sx={{ color: 'action.active' }} />
                        </IconButton>
                    </Box>
                </Grid>
            </Grid>
        </>
    )
}

export default HeaderMobile