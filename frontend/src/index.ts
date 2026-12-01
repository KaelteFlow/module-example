import {IFrontendModule} from "@kaelteflow/frontend-sdk";
import {routes} from "./routes/routes";
import {Scope} from "@kaelteflow/shared";

export default {
    routes,
    navigation: [
        {
            name: "Example Category",
            children: [
                {
                    name: "Example Page",
                    path: "/",
                    icon: "fa-solid fa-house"
                },
                {
                    name: "Example Page with Perms",
                    path: "/example-page",
                    icon: "fa-solid fa-lock",
                    permission: Scope.ADMINISTRATOR
                },
                {
                    name: "Sub Category",
                    children: [
                        {
                            name: "Example Page",
                            path: "/",
                            icon: "fa-solid fa-house"
                        }
                    ]
                }
            ]
        }
    ]
} satisfies IFrontendModule;