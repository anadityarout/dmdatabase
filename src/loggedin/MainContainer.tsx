// @ts-nocheck
import React, { useContext } from "react";
import { Context } from "../Context";
import LightFixtureForm from "../form/v2/FIxtureDetails";
import { FixturePage } from "../form/FixturePage";
import { TasksView } from "../taskpage/TasksView";
import { UserPage } from "../userpage/UserPage";
import { PreviewPage } from "../form/v2/PreviewPage";
import ProposalApp from "../Proposal/App";
import AdminApp from "../Admin/src/AdminApp";
import ControlSchedule from "../form/v2/ControlSchedule";   // ✅ IMPORTANT
import { DiffuserView } from "../test/DiffuserView";

export const MainContainerView = (props) => {
    const context = useContext(Context);

    switch (context.page) {

        case "control schedule":
            return <ControlSchedule />;

        case "Fixtures":
            return (
                <div style={{ height: "100%" }}>
                    {
                        props.currentView === 'users'
                            ? <UserPage />
                            : <FixturePage toolbarHeight={props.height} />
                    }
                </div>
            );

        case "Test page":
            return <LightFixtureForm />;

        case "Preview":
            return <PreviewPage />;

        case "Diffuser":
            return <DiffuserView />;

        case "Proposal":
            return <ProposalApp />;

        case "Admin Dashboard":
            return <AdminApp />;

        default:
            return <TasksView />;
    }
};
