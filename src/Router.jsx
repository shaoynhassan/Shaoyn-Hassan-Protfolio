import { createBrowserRouter } from "react-router";
import Home from "./layout/Home";
import Roots from "./Roots";
import Resume from "./layout/Resume";
import Project from "./layout/Project";
import Skill from "./components/Skill";
import Contact from "./layout/Contact";
import AboutMeResume from "./components/AboutMeResume";
import EducationResume from "./components/EducationResume";
import ExperienceResume from "./components/ExperienceResume";


const router = createBrowserRouter([
    {
        path: "/",
        element:<Roots></Roots>,
        children:[
            {
                path:'/',
                element:<Home></Home>
            },
            {
                path:'/resume',
                element:<Resume></Resume>,
                children:[
                      {
                    index: true,
                    element: <AboutMeResume />
                    },
                    {
                    path:"about-me",
                    element:<AboutMeResume></AboutMeResume>
                   },
                   {
                    path:"skills",
                    element:<Skill></Skill>
                   },
                   {
                    path:"education",
                    element:<EducationResume></EducationResume>

                   },
                   {
                    path:"experience",
                    element:<ExperienceResume></ExperienceResume>
                   }           
                ]
            },
            {
                path:"/project",
                element:<Project></Project>
            },
            {
                path:"/contact",
                element:<Contact></Contact>
            }
        ]
        
    }
])
export default router