// @ts-nocheck
import { Container } from "../../assets/Container";
import { MyDocument } from "../../assets/MyDocument";
import { getValueFromStorage, StorageKeys } from "../../storage/StorageUtils";

export const PreviewPage = (props) => {
    const formData = JSON.parse(getValueFromStorage(StorageKeys.project) ?? "{}");
    return (
        <Container style={{height: "100%", width: "100%"}}>
            <MyDocument
                getValue={key => { return formData[key]; }}
                key={0}
                highlighted={{}} />
        </Container>
    );
}

