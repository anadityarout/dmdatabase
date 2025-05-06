import { FixturePage } from "../form/FixturePage";
import { UserPage } from "../userpage/UserPage";

export const MainContainerView = (props) => {
    return (
        <div style={{height: "100%"}}>
            {
                props.currentView === 'users' ?
                    <UserPage /> :
                    <FixturePage toolbarHeight={props.height} />
            }
        </div>
    );
}