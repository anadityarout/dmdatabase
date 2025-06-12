import React, { useContext } from "react";
import { Context } from "../Context";
import { FixturePage } from "../form/FixturePage";
import { TasksView } from "../taskpage/TasksView";
import { UserPage } from "../userpage/UserPage";

export const MainContainerView = (props) => {
    const context = useContext(Context)

    return context.page === "Fixtures" ? (
        <div style={{height: "100%"}}>
            {
                props.currentView === 'users' ?
                    <UserPage /> :
                    <FixturePage toolbarHeight={props.height} />
            }
        </div>
    ) : <TasksView /> ;
}