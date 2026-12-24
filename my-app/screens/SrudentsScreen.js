import React from "react";
import { View,StyleSheet,Text } from "react-native";
import StudentDetail from "../components/StudentDetail";
import Ana from '../assets/ana.jpg';
import Albert from "../assets/albert.jpg";
import Ema from "../assets/ema.jpg";

export default function StudentsScreen(){
    return(
        <View style={styles.container}>
            <Text style={styles.titile}>Our Students</Text>

            <StudentDetail 
            name="Ana"
            description="Learning React Native and mobile Development"
            image={Ana}
             
             />

            
            <StudentDetail 
            name="Albert"
            description="Learning React Native and mobile Development"
            image={Albert}
             
             />
             
            <StudentDetail 
            name="Ema"
            description="Learning React Native and mobile Development"
            image={Ema}
             
             />
        
        
        </View>
    )
};

const styles = StyleSheet.create(
    {
        container:{
            flex:1,
            padding:20,
            backgroundColor:"#f1f5f9"

        },
        titile:{
            fontSize:29,
            fontWeight:'bold',
            color:"#1e293b",
            marginBottom:20,
        }

    }
)

