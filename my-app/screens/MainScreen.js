import React  from "react";
import { View,Text, Button } from "react-native";

function MainScreen(){
    return(
        <View>
            <Text>Hello from Main screen!</Text>

            <Button
                title="go to Donje scrren"
                onPress={()=> navigation.navigate('Donje')}
            ></Button>
        </View>
    )
}

export default MainScreen