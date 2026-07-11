import { View } from "react-native";

interface Circle {
    width: number;
    height: number;
    borderRadius: number;    
    className?: string;
    topValue?: number;
    rightValue?: number;
    bottomValue?: number;
    leftValue?: number;
}

export default function CircleShape(c: Circle) {
    return (
        <View
            className={`${c.className ?? ""}`}
            style={{
                width: c.width,
                height: c.height,      
                borderRadius: c.borderRadius,
                position: "absolute",           
                ...(c.topValue !== undefined && { top: c.topValue }),  // ... - spred syntax
                ...(c.rightValue !== undefined && { right: c.rightValue }),  // ... - spred syntax
                ...(c.bottomValue !== undefined && { bottom: c.bottomValue }),  //... - spred syntax
                ...(c.leftValue !== undefined && { left: c.leftValue }) // ... - spred syntax (false wunoth mukuth add karnne na.true wunoth anthimta add krnwa)
            }}>

        </View>);
}