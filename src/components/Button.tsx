import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";


export interface IProps {
    pressFunction: Function;
    buttonText: String;
}

const Button = ({ pressFunction, buttonText }: IProps) => {
    const [focus, setFocused] = useState(false);
    return (
        <>
            <TouchableOpacity activeOpacity={0.7}
                style={[styles.buttonContainer, focus && styles.focused]}
                onPress={() => pressFunction()}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}>
                <Text style={styles.buttonText}>{buttonText}</Text>
            </TouchableOpacity>
        </>
    );
};

const styles = StyleSheet.create({
    buttonContainer: {
        backgroundColor: '#6b655d',
        padding: 10,
        margin: 10,
        width: 150,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        fontSize: 20,
        color: 'white',
    },
    focused: {
        borderWidth: 5,
        borderColor: 'yellow',
    },
});

export default Button;
