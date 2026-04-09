import { Container, Dialog } from "@mui/material"
import type { JSX } from "react"

interface ModalAuthProps {
    title: string;
    element: JSX.Element;
}

const ModalAuth = (props: ModalAuthProps): JSX.Element => {

    return (
        <Container
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100%"
            }}>
            <Dialog open={true} title={props.title}>
                {props.element}
            </Dialog>

        </Container>
    )
}

export default ModalAuth