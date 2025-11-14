const { SlashCommandBuilder, Guild} = require('discord.js');
const FileSystem = require("fs");

module.exports = {

    data: new SlashCommandBuilder()
        .setName('rbadd')
        .setDescription('Adds +1 RB to the RB counter of an entered user')
        .addStringOption(option =>
            option.setName('username')
                .setDescription('Username input string')
                .setRequired(true)),
    async execute(interaction) {



        //TO DO: Ensure that Discord receives response within 3 seccond window time,
        //otherwise the bot will crash and won't stay online after using a slash command
        

        // High-Level Overview:
        // Read in the currently stored JSON data
        // Compare the entered display name to the list of member display names from the JSON data
        // If a match is found, give them +1 RB, if not, create an entry for them in the JSON data with 1 RB
        // Write updates to the JSON data, and push changes to the JSON file


        // Read local JSON file data and convert it into a JSON object
        let JSONString = FileSystem.readFileSync("data/rbdata.json", "utf8", (err, data) => {

            if (err) {
                console.error(err);
                return;
            }

            return data;

        });
        // Turn string into JSON Object, then make Array of all JSON objects
        let JSONObj = JSON.parse(JSONString); //JSON Object
        let JSONArr = Object.values(JSONObj); //JSON Array

        // console.log(JSONArr);

        // const guild = Guildscache.get("1335356492353900624");
        let userToRB = await interaction.options.getString('username');
        const guild = message.guild;
        let memberCount = guild.memberCount;
        // let totalUsers = await interaction.guild.members.fetch();
        console.log(memberCount);
        
        // await interaction.deferReply();

        for (let i = 0; i < totalUsers.length; i ++) {

            // console.log(typeof(totalUsers[i]));
            // if user tries to RB 1GBot, that ain't happenin', man.
            if (userToRB == "1GBot") {

                interaction.reply("You can't RB me man.")
            }

            else if (userToRB == totalUsers[i].user.displayName) {


                for (let j = 0; j < JSONArr.length; j++) {

                    // if user already exists, then add 1 to rbCount
                    if (obj.displayName == totalUsers[i].user.displayName) {

                        console.log("User already exists; giving them +1 RB!");
                        obj.rbCount++;
                        jsonConvertString = JSON.stringify(JSONArr) //, null, 2)
                        FileSystem.writeFileSync("data/rbdata.json", jsonConvertString);
                        interaction.reply(`Gave +1 RB to ${member.user.displayName}`);
                    }

                    else {

                        console.log(`Found user to RB: ${member.user.displayName}`);
                        let JSONUser = {
                            "userId": `${member.user.id}`,
                            "displayName": `${member.user.displayName}`,
                            "rbCount": 1
                        }

                        //#region JSON Update Explaination
                        // The code below pushes the JSONUser object to the JSON Array,
                        // then converts the JSON Array to a string to be written to the file.
                        // It overwrites the data in the file, and since the whole function 
                        // already grabs the current data inside the file, 
                        // it effectively won't delete any data already in the file.
                        //#endregion
                        JSONArr.push(JSONUser);
                        jsonConvertString = JSON.stringify(JSONArr) //, null, 2)
                        FileSystem.writeFileSync("data/rbdata.json", jsonConvertString);
                        interaction.editReply(`Found user to RB: ${member.user.displayName}`);
                    }
                };
            }
        }
        
        // totalUsers.forEach(member => {

        //     // if user tries to RB 1GBot, that ain't happenin', man.
        //     if (userToRB == "1GBot") {

        //         interaction.reply("You can't RB me man.")
        //     }

        //     else if (userToRB == member.user.displayName) {


        //         JSONArr.forEach(obj => {

        //             // if user already exists, then add 1 to rbCount
        //             if (obj.displayName == member.user.displayName) {

        //                 console.log("User already exists; giving them +1 RB!");
        //                 obj.rbCount++;
        //                 jsonConvertString = JSON.stringify(JSONArr) //, null, 2)
        //                 FileSystem.writeFileSync("data/rbdata.json", jsonConvertString);
        //                 interaction.editReply(`Gave +1 RB to ${member.user.displayName}`);
        //             }

        //             else {

        //                 console.log(`Found user to RB: ${member.user.displayName}`);
        //                 let JSONUser = {
        //                     "userId": `${member.user.id}`,
        //                     "displayName": `${member.user.displayName}`,
        //                     "rbCount": 1
        //                 }

        //                 //#region JSON Update Explaination
        //                 // The code below pushes the JSONUser object to the JSON Array,
        //                 // then converts the JSON Array to a string to be written to the file.
        //                 // It overwrites the data in the file, and since the whole function 
        //                 // already grabs the current data inside the file, 
        //                 // it effectively won't delete any data already in the file.
        //                 //#endregion
        //                 JSONArr.push(JSONUser);
        //                 jsonConvertString = JSON.stringify(JSONArr) //, null, 2)
        //                 FileSystem.writeFileSync("data/rbdata.json", jsonConvertString);
        //                 interaction.editReply(`Found user to RB: ${member.user.displayName}`);
        //             }
        //         });
        //     }
        // }); //EOforEach


        await interaction.reply("Command run successful.");

    }, //EOasync

}; //EOF