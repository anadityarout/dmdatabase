import React, { useContext } from "react";
import { TextView } from "../assets/TextView";
import { Context } from "../Context";
import { FixturePage } from "../form/FixturePage";
import { TasksView } from "../taskpage/TasksView";
import { TestView } from "../test/TestVIew";
import { UserPage } from "../userpage/UserPage";

export const MainContainerView = (props) => {
    const context = useContext(Context)

    switch (context.page) {
        case "Fixtures":
            return <div style={{ height: "100%" }}>
                {
                    props.currentView === 'users' ?
                        <UserPage /> :
                        <FixturePage toolbarHeight={props.height} />
                }
            </div>;

        case "Test page":
            return <TestView />

        default:
            return <TasksView />
    }
}