import { Control, Controller, FieldValues, Path } from "react-hook-form"
import { TextInputProps, View, Text, TextInput, TouchableOpacity } from "react-native"
import MaterialIcons from "@expo/vector-icons/MaterialIcons"
import { colors } from "../../shared/colors"
import { useState } from "react"
import clsx, {} from "clsx"

interface AppInputParams<T extends FieldValues> extends TextInputProps {
    control: Control<T>
    name: Path<T>
    leftIconName: keyof typeof MaterialIcons.glyphMap
    label: string
}

export const AppInput = <T extends FieldValues>({ control, name, leftIconName, secureTextEntry, label, ...props }: AppInputParams<T>) => {

    const [isPasswordVisible, setIsPasswordVisible] = useState(secureTextEntry)

    const [isFocused, setIsFocused] = useState(false)


    return (
        <Controller control={control} name={name} render={({ field: { onChange, value }, fieldState: { error } }) => (

            <View className="w-full mt-">
                <Text className={clsx("mb-2 mt-3 text-base", isFocused ? "text-accent-brand" : "text-gray-600")}>{label}</Text>


                <TouchableOpacity className="flex-row items-center border-b-[1px] border-gray-600 ">

                    <MaterialIcons 
                        name={leftIconName} 
                        size={24} 
                        color={isFocused ? colors["accent-brand"] : colors.gray["600"]} 
                        className="mr-2" 
                    />


                    <TextInput
                        {...props}
                        onChangeText={onChange}
                        value={value}
                        placeholderTextColor={colors.gray["700"]}
                        className="flex-1 text-white text-base"
                        onFocus={() => setIsFocused(true)}
                        secureTextEntry={isPasswordVisible} //
                        onBlur={() => setIsFocused(false)}
                    />

                    {secureTextEntry && (
                        <TouchableOpacity onPress={() => setIsPasswordVisible(prev => !prev)}>
                            <MaterialIcons
                                name={isPasswordVisible ? "visibility" : "visibility-off"}
                                size={24}
                                color={colors.gray["600"]}
                            />
                        </TouchableOpacity>
                    )}
                    

                </TouchableOpacity>

                {error && <Text className="text-red-500 text-sm mt-1">{error.message}</Text>}

            </View>
        )}
        />
    )
}

/** Para adicionar "if" dentro de algum componente a sintaxe deve ser "{condição &&}" , 
e veja ali que se a condição for {condição && adicionamos o componente "<MaterialIcons>"} **/