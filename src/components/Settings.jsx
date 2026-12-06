import { NavigationItem } from "./Navigation/NavigationItem";
import { IoMdSettings } from "react-icons/io";
export function Settings(){
    return <NavigationItem icon={<IoMdSettings/>} title="Settings" />;
}