// @ts-nocheck
import React, { useContext } from "react";
import { TextView } from "../assets/TextView";
import { Context } from "../Context";
import LightFixtureForm from "../form/v2/FIxtureDetails";
import { FixturePage } from "../form/FixturePage";
import { TasksView } from "../taskpage/TasksView";
import { TestView } from "../test/TestVIew";
import { UserPage } from "../userpage/UserPage";
import SpecSheet from "../form/v2/ProjectPage";
import { PreviewPage } from "../form/v2/PreviewPage";
import ProposalApp from "../Proposal/App";   // ✅ ADD THIS
import AdminApp from "../Admin/src/AdminApp";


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
            return <LightFixtureForm />

        case "Preview":
            return <PreviewPage />

        case "Proposal":                // ✅ ADD THIS
            return <ProposalApp />      // ✅ ADD THIS

        default:
            return <TasksView />
            case "Admin Dashboard":
    return <AdminApp />;

    }
}
