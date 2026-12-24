
import React from "react";
import { View,Image ,StyleSheet,Text} from "react-native";


 function StudentDetail({name,description, image}){

    return(
          <View style={styles.card}>
            <Image source={image} style={styles.image} />

            <View style={styles.info}>
                <Text style={styles.name}> {name}</Text>
                <Text style={styles.description}> {description}</Text>
            </View>
          

        </View>
        
    )

}
const styles = StyleSheet.create({
    card:{
        flexDirection:'row',
        alignItems:'center',
        backgroundColor:"#ffffff",
        padding:15,
        borderRadius:12,
        marginBottom:15,
        borderWidth:1,
        borderColor:"#e2e8f0"

    },
    image:{
        width:80,
        height:80,
        borderRadius:40,
    },
    info:{
        flex:1,
        marginLeft:15,
    },
    name:{
        fontSize:20,
        fontWeight:'bold',
        color:"#2563eb",
        marginBottom:5,
    },
    description:{
        fontSize:15,
        color:'#64748b'
    }
})
export default StudentDetail