import { View, Text, TouchableOpacity, TouchableOpacityProps } from "react-native"
import { MaterialIcons } from "@expo/vector-icons"
import { ReactNode } from "react"
import clsx from "clsx"
import { colors } from "../../shared/colors"

type AppButtonMode = "fill" | "outline"

interface AppButtonParams extends TouchableOpacityProps {
    mode?: AppButtonMode
    iconName?: keyof typeof MaterialIcons.glyphMap
    children?: ReactNode
}

export const AppButton = ({ mode = "fill", iconName, children, ...props }: AppButtonParams) => {

    const isFill = mode === "fill"

    return (
            <TouchableOpacity 
            {...props}
            className={clsx(
                "w-full rounded-xl px-5 flex-row items-center h-button",
                iconName ? "justify-between" : "justify-center",

                {
                    "bg-accent-brand": isFill,
                    "bg-none border-[1px] border-accent-brand": !isFill
                }
            )}
            >
                <Text 
                className={clsx("text-base", 
                { 
                  "text-white": isFill,
                  "text-accent-brand": !isFill
                })}>{children}</Text>
                
                <MaterialIcons name={iconName} size={24} color={isFill ? colors.white : colors["accent-brand"]} />

            </TouchableOpacity>
    )
}