import { useDispatch, useSelector } from "react-redux"
import { useFormik } from "formik"
import * as Yup from "yup"
import {
    Container,
    TextField,
    Button,
    Box,
    Typography,
    CircularProgress,
    Alert,
    Dialog,
    Grid,
    IconButton,
    Divider
} from "@mui/material"
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';
import { loginThunk } from "../../services/redux/slices/auth_slice"
import type { AppDispatch, RootState } from "../../services/redux/store"
import { useState } from "react";

const validationSchema = Yup.object({
    email: Yup.string()
        .email("Format email tidak valid")
        .required("Email harus diisi"),
    password: Yup.string()
        .min(6, "Password minimal 6 karakter")
        .required("Password harus diisi")
})

const Login = () => {
    const dispatch = useDispatch<AppDispatch>();
    const [openModal, setOpenModal] = useState(true);
    const { loading, error } = useSelector((state: RootState) => state.auth);

    const formik = useFormik({
        initialValues: {
            email: "",
            password: ""
        },
        validationSchema,
        onSubmit: (values) => {
            dispatch(loginThunk(values))
                .unwrap()
                .then(() => {
                    console.log("Login sukses");
                })
                .catch((error) => {
                    console.log("Login gagal", error);
                });
        }
    });

    return (
        <Container maxWidth="sm" sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <Dialog open={openModal} fullWidth>
                <Grid container justifyContent="center" alignItems="center" sx={{ paddingX: 2 }}>
                <Grid size={12} sx={{ position: "relative" }}>
                    <IconButton sx={{ position: "absolute", top: 16, right: 16 }} onClick={() => setOpenModal(false)}>
                        X
                    </IconButton>
                </Grid>
                <Grid container justifyContent="center" alignItems="center" sx={{ padding: 3, marginTop: 6 }}>
                    <Grid size={12} sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexDirection: "row", gap: 2, mb: 3 }}>
                        <Typography variant="h3" component="h2" sx={{ mb: 3, textAlign: "center" }}>
                            Masuk
                        </Typography>
                        <Typography variant="h5" component="h2" sx={{ mb: 3, textAlign: "center", color: "green" }}>
                            Daftar
                        </Typography>
                    </Grid>
                    <Grid size={12}>
                    {error && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}

                    <Box component="form" onSubmit={formik.handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <Typography variant="h6" component="h6">
                            Nomor Handphone atau Email
                        </Typography>
                        <TextField
                            fullWidth
                            label="Email"
                            name="email"
                            type="email"
                            variant="outlined"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.email && Boolean(formik.errors.email)}
                            helperText={formik.touched.email && formik.errors.email}
                        />

                        {/* <TextField
                            fullWidth
                            label="Password"
                            name="password"
                            type="password"
                            variant="outlined"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.password && Boolean(formik.errors.password)}
                            helperText={formik.touched.password && formik.errors.password}
                        /> */}
                        <Grid sx={{ display: "flex" , justifyContent: "flex-end", alignItems: "flex-end" }}>
                        <Button
                            variant="text"
                            sx={{ color: "green" }}
                            onClick={() => console.log("Lupa Password")}
                        >
                            Lupa Password?
                        </Button>
                        </Grid>


                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            disabled={loading}
                            sx={{ mt: 2 }}
                        >
                            {loading ? <CircularProgress size={24} /> : "Selanjutnya"}
                        </Button>
                        <Typography variant="h6" component="h6" sx={{ textAlign: "center", fontWeight: "light", color: "gray" }}>
                           <Divider>atau masuk dengan</Divider>
                        </Typography>

                        <Button
                            variant="outlined"
                            fullWidth
                            startIcon={<QrCodeScannerIcon />}
                            onClick={() => console.log("Masuk dengan Google")}
                        >
                            Scan QR Code
                        </Button>
                    </Box>
                    </Grid>
                </Grid>
                    </Grid>

            </Dialog>
        </Container>
    )
}

export default Login