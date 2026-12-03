import React from "react";
import { View ,Text,Button} from "react-native";


const DonjeScreen =()=>{
    return(
        <View>
            <Text>Hello from Donje screen</Text>


            <Button
                title="go to Main Screen"
                onPress={()=> navigation.goBack()}
            >

            </Button>
        </View>
    )
}

export default DonjeScreen                           