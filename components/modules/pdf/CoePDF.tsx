import React from 'react';
import { Document, Page, Text, View, PDFViewer, StyleSheet, Image } from '@react-pdf/renderer';
import moment from 'moment';

const styles = StyleSheet.create({
    fullPage: {
        width: '100%',
        height: '85vh',
    },
    page: {
        paddingTop: 30,
        paddingLeft: 81,
        paddingRight: 81,
        paddingBottom: 40,
        fontSize: 11,
        lineHeight: 1.8,
        textAlign: 'justify',
        
    },
     pageWithCompen: {
        paddingTop: 20,
        paddingLeft: 81,
        paddingRight: 81,
        paddingBottom: 40,
        fontSize: 11,
        lineHeight: 1.8,
        textAlign: 'justify'
        
    },
    textTitle: {
        textAlign: 'center',
        fontSize: 20,
        marginBottom: 30,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 4,
        color:'#ff0000',
        textDecoration:'underline'
    },
    positionSection: {
        marginTop: -10,
        marginBottom: 20,
    },
    section: {
        marginBottom: 20,
    },
    signature: {
        marginTop: 90,
        alignSelf: 'flex-start',
        textAlign: 'left',
        width:150,
    },
    header: {
        textAlign: 'center',
        marginBottom: 20,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    bold: {
        marginBottom: 0,
    },
    withCompenTitle:{
        textAlign: 'center',
        fontSize: 14,
        marginBottom: 15,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        color:'#ff0000',
        textDecoration:'underline'
    },
    sectiontwo: {
        marginBottom: 15,
    },
    image: {
        width: 150,
    },
    sectionCenter: {
        flexDirection: "column",
        justifyContent: "center",
        alignContent: "center",
        textAlign: "center",
        paddingBottom: 50
    },
    
    
});


const INDENT = '\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0';

interface CoeInterface {
    data: any;
}

const CoePDF = ({
    data
}: CoeInterface) => {
    console.log(data);
        return(
    <PDFViewer style={styles.fullPage}>
        <Document>

        {data.coe_format === "Normal Format" &&
         data.employment_status === "Regular" && (
            <Page size="LETTER" style={styles.page}>
                <View
                    style={{...styles.sectionCenter,paddingLeft:0 , marginLeft:-42}}
                >   
                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "flex-start",
                        }}
                    >
                        <Image
                            style={styles.image}
                            src="/images/photoline_header.png"
                        />
                        <View
                            style={{
                                flexDirection: "row",
                                marginLeft: 8,
                                height: 55,
                            }}
                        >
                            <View
                                style={{
                                    width: 1,
                                    backgroundColor: "#28669D",
                                    marginRight: 8,
                                }}
                            />

                            <View>
                                <Text
                                    style={{
                                        fontSize: 10,
                                        fontWeight: "bold",
                                        color: "#28669D",
                                    }}
                                >
                                    {process.env.NEXT_PUBLIC_COMPANY}
                                </Text>

                                <Text style={{ fontSize: 9, color: "#28669D" }}>
                                    {process.env.NEXT_PUBLIC_COMPANY_ADDRESS}
                                </Text>
                                <Text style={{ fontSize: 9, color: "#28669D" }}>
                                    {process.env.NEXT_PUBLIC_COMPANY_STREET}
                                </Text>
                                <Text style={{ fontSize: 8, color: "#28669D" }}>
                                    {process.env.NEXT_PUBLIC_COMPANY_CITY}
                                </Text>
                                <Text style={{ fontSize: 8, color: "#28669D" }}>
                                    {process.env.NEXT_PUBLIC_COMPANY_CITY1}
                                </Text> 
                            </View>
                        </View>
                    </View>
                </View>
                <View style={styles.section}>
                    <Text style={styles.textTitle}>Certification</Text>
                </View>

                { data.employee_status === "active" && <>

                    { data.coe_reason === "Certificate of Leave - Special"
                        ?
                        <>
                            <View style={styles.section}>
                                <Text hyphenationCallback={(word: string) => [word]}>
                                    
                                    This is to certify that <Text style={{fontWeight:'Bold'}}>{data.gender === "Male" ? "Mr." : "Ms."} {data.first_name + " " + data.middle_initial + data.last_name}</Text> will be on Vacation leave from {data.leave_from} to {data.leave_to+" "}
                                     for {data.gender === "Male" ? "his" : "her"} {data.purpose}.
                                </Text>
                            </View>
                        </>
                        :
                        <>
                            <View style={styles.section}>
                                <Text hyphenationCallback={(word: string) => [word]}>
                                 
                                    This is to certify that <Text style={{fontWeight:'Bold'}}>{data.gender === "Male" ? "Mr." : "Ms."} {data.first_name + " " + data.middle_initial + data.last_name}</Text> is currently employed by <Text>{process.env.NEXT_PUBLIC_COMPANY}</Text>, 
                                    holding the position of:
                                </Text>
                            </View> 
                        </>

                    } 
                    <View style={styles.section}>
                       
                        {data.positions?.map((item: any, index: number) => (
                            <Text
                                key={index}
                                hyphenationCallback={(word: string) => [word]}
                            >
                                <Text style={{ textTransform: 'uppercase' }}>
                                     {INDENT}
                                    {item.position}
                                </Text>
                                {" from "}
                                {item.date_start}
                                { (data.positions.length-1) == index
                                    ? ` up to present`
                                    : ` to ${item.date_end}`
                                }
                            </Text>
                        ))}
                    </View>                
                    { data.include_salary === "Yes" &&
                        <View style={styles.section}>
                            <Text hyphenationCallback={(word: string) => [word]}>
                               
                                {data.gender === "Male" ? "Mr." : "Ms."} {data.last_name} is receiving a monthly basic salary amounting to {data.salary} exclusive of performance incentive.
                            </Text>
                        </View>
                    }

                    <View style={styles.section}>
                        <Text hyphenationCallback={(word: string) => [word]}>
                            This is also to certify that {data.gender === "Male" ? "Mr." : "Ms."} {data.last_name} has been cleared of any monetary accountability whatsoever with regard to {data.gender === "Male" ? "his" : "her"} employment.
                        </Text>
                    </View>

                    <View style={styles.section}>
                        <Text hyphenationCallback={(word: string) => [word]}>
                           
                            This certification is being issued upon the request of {data.gender === "Male" ? "Mr." : "Ms."} {data.last_name} {data.purpose === "whatever legal purpose it may serve" ? "for" : "in relation to"}{data.purpose !== "whatever legal purpose it may serve" && (data.gender === "Male" ? " his" : " her")}
                            {" " + data.purpose}.
                        </Text> 
                    </View>
                </>}

                { data.employee_status === "inactive" &&
                    <>
                        <View style={styles.section}>
                            <Text hyphenationCallback={(word: string) => [word]}>
                                {INDENT}
                                This is to certify that <Text style={styles.bold}>{data.gender === "Male" ? "Mr." : "Ms."} {data.first_name + " " + data.middle_initial + data.last_name}</Text> was employed by <Text style={styles.bold}>{process.env.NEXT_PUBLIC_COMPANY}</Text> as {data.positions.length === 1 && <><Text style={styles.bold}>{data.current_position} from {data.date_of_stay}. </Text></>}
                            </Text>
                        </View>
                        
                        { data.positions.length > 1 &&
                            <View style={styles.positionSection}>
                                { data.positions.map((position: any, key: number) => (
                                        <Text key={key} style={styles.bold}>
                                            {INDENT}{position.position} from {position.date_start} to {position.date_end}
                                        </Text>
                                    ))
                                }
                            </View>
                        }

                        { data.include_salary === "Yes" &&
                            <View style={styles.section}>
                                <Text hyphenationCallback={(word: string) => [word]}>
                                  
                                    {data.gender === "Male" ? "Mr." : "Ms."} {data.last_name} is receiving a monthly basic salary amounting to Pesos: {data.salary} exclusive of performance incentive.
                                </Text>
                            </View>
                        }

                        { (data.employment_status === "AWOL" || data.employment_status === "Terminated")
                            ?
                            <View style={styles.section}>
                                <Text hyphenationCallback={(word: string) => [word]}>
                                    
                                    For further verification regarding {data.gender === "Male" ? "his " : "her "}performance and other employment records, please feel free to reach us at {process.env.NEXT_PUBLIC_HR_CONTACT} or email us at {process.env.NEXT_PUBLIC_HR_EMAIL}.
                                </Text>
                            </View>
                            :
                            <View style={styles.section}>
                                <Text hyphenationCallback={(word: string) => [word]}>
                           
                                    Should you need to verify any information or do background checking, please email us at {process.env.NEXT_PUBLIC_HR_EMAIL}.
                                </Text>
                            </View>
                        }

                        <View style={styles.section}>
                            <Text hyphenationCallback={(word: string) => [word]}>
                             
                                This certification is being issued upon the request of {data.gender === "Male" ? "Mr." : "Ms."} {data.last_name} {data.purpose === "whatever legal purpose it may serve" ? "for" : "in relation to"}{data.purpose !== "whatever legal purpose it may serve" && (data.gender === "Male" ? " his" : " her")}
                                {" " + data.purpose}.
                            </Text>
                        </View>
                    </>
                }
                <View style={styles.section}>
                    <Text>Given this {moment().format('Do [day of] MMMM YYYY')}.</Text>
                </View>
                
                <View style={styles.signature}>
                    <Text style={{...styles.bold,fontWeight:'Bold'}}>{process.env.NEXT_PUBLIC_HR_ADMIN_SIGNATORY}</Text>
                    <Text style={{...styles.bold}}>{process.env.NEXT_PUBLIC_HR_ADMIN_POSITION}</Text>
                </View>
                <View
                    style={{
                        position: "absolute",
                        bottom: 15,
                        left: -72,
                     
                        width:750,
                        height: 20,
                        backgroundColor: "#0066FF",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-around",
                        paddingHorizontal: 30,
                    }}
                >
                    <Text style={{ color: "#FFFFFF", fontSize: 11 , lineHeight: 1,}}>
                        Telephone: {process.env.NEXT_PUBLIC_COMPANY_CONTACT} / {process.env.NEXT_PUBLIC_SECOND_COMPANY_CONTACT}
                    </Text>

                    <Text style={{ color: "#FFFFFF", fontSize: 11, lineHeight: 1, }}>
                        Email Address: {process.env.NEXT_PUBLIC_HR_EMAIL}
                    </Text>
                </View>
            </Page>
         )}
          {data.coe_format === "Normal Format" &&
        ( data.employment_status === "Probationary") && (
            <Page size="LETTER" style={styles.page}>
                 <View
                    style={{...styles.sectionCenter,paddingLeft:0 , marginLeft:-42}}
                >   
                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "flex-start",
                        }}
                    >
                        <Image
                            style={styles.image}
                            src="/images/photoline_header.png"
                        />
                        <View
                            style={{
                                flexDirection: "row",
                                marginLeft: 8,
                                height: 55,
                            }}
                        >
                            <View
                                style={{
                                    width: 1,
                                    backgroundColor: "#28669D",
                                    marginRight: 8,
                                }}
                            />

                            <View>
                                <Text
                                    style={{
                                        fontSize: 10,
                                        fontWeight: "bold",
                                        color: "#28669D",
                                    }}
                                >
                                    {process.env.NEXT_PUBLIC_COMPANY}
                                </Text>

                                <Text style={{ fontSize: 9, color: "#28669D" }}>
                                    {process.env.NEXT_PUBLIC_COMPANY_ADDRESS}
                                </Text>
                                <Text style={{ fontSize: 9, color: "#28669D" }}>
                                    {process.env.NEXT_PUBLIC_COMPANY_STREET}
                                </Text>
                                <Text style={{ fontSize: 8, color: "#28669D" }}>
                                    {process.env.NEXT_PUBLIC_COMPANY_CITY}
                                </Text>
                                <Text style={{ fontSize: 8, color: "#28669D" }}>
                                    {process.env.NEXT_PUBLIC_COMPANY_CITY1}
                                </Text> 
                            </View>
                        </View>
                    </View>
                </View>
                <View style={styles.section}>
                    <Text style={styles.textTitle}>Certification</Text>
                </View>

                { data.employee_status === "active" && <>

                    { data.coe_reason === "Certificate of Leave - Special"
                        ?
                        <>
                            <View style={styles.section}>
                                <Text hyphenationCallback={(word: string) => [word]}>
                                    {INDENT}
                                    This is to certify that <Text style={{fontWeight:'Bold'}}>{data.gender === "Male" ? "Mr." : "Ms."} {data.first_name + " " + data.middle_initial + data.last_name}</Text> will be on Vacation leave from {data.leave_from} to {data.leave_to+" "}
                                     for {data.gender === "Male" ? "his" : "her"} {data.purpose}.
                                </Text>
                            </View>
                        </>
                        :
                        <>
                            <View style={styles.section}>
                                <Text hyphenationCallback={(word: string) => [word]}>
                                   
                                    This is to certify that <Text style={{fontWeight:'Bold'}}>{data.gender === "Male" ? "Mr." : "Ms."} {data.first_name + " " + data.middle_initial + data.last_name}</Text> has been a probationary employee with <Text>{process.env.NEXT_PUBLIC_COMPANY}</Text> as a <Text>{data.current_position}</Text> for a period of <Text>______________</Text> until <Text>______________</Text> . {data.gender === "Male" ? "His" : "Her"} last assignment was at <Text>{data.current_branch}</Text>.
                                </Text>
                            </View> 
                        </>

                    }                    
                    { data.include_salary === "Yes" &&
                        <View style={styles.section}>
                            <Text hyphenationCallback={(word: string) => [word]}>
                                {data.gender === "Male" ? "Mr." : "Ms."} {data.last_name} is receiving a monthly basic salary amounting to {data.salary} exclusive of performance incentive.
                            </Text>
                        </View>
                    }

                    <View style={styles.section}>
                        <Text hyphenationCallback={(word: string) => [word]}>
                            This is also to certify that {data.gender === "Male" ? "Mr." : "Ms."} {data.last_name} has been cleared of any monetary accountability whatsoever with regard to {data.gender === "Male" ? "his" : "her"} employment.
                        </Text>
                    </View>

                    <View style={styles.section}>
                        <Text hyphenationCallback={(word: string) => [word]}>
                            
                            This certification is being issued upon the request of <Text>{data.gender === "Male" ? "Mr." : "Ms."} {data.last_name}</Text> {data.purpose === "whatever legal purpose it may serve" ? "for" : "in relation to"}{data.purpose !== "whatever legal purpose it may serve" && (data.gender === "Male" ? " his" : " her")}
                            {" " + data.purpose}.
                        </Text> 
                    </View>
                </>}

                { data.employee_status === "inactive" &&
                    <>
                        <View style={styles.section}>
                            <Text hyphenationCallback={(word: string) => [word]}>
                               
                                This is to certify that <Text style={{fontWeight:'Bold'}}>{data.gender === "Male" ? "Mr." : "Ms."} {data.first_name + " " + data.middle_initial + data.last_name}</Text> was employed by <Text>{process.env.NEXT_PUBLIC_COMPANY}</Text> as {data.positions.length === 1 && <><Text>{data.current_position} from {data.date_of_stay}. </Text></>}
                            </Text>
                        </View>
                        
                        { data.positions.length > 1 &&
                            <View style={styles.positionSection}>
                                { data.positions.map((position: any, key: number) => (
                                        <Text key={key} style={styles.bold}>
                                            {INDENT}{position.position} from {position.date_start} to {position.date_end}
                                        </Text>
                                    ))
                                }
                            </View>
                        }

                        { data.include_salary === "Yes" &&
                            <View style={styles.section}>
                                <Text hyphenationCallback={(word: string) => [word]}>
                                  
                                    {data.gender === "Male" ? "Mr." : "Ms."} {data.last_name} is receiving a monthly basic salary amounting to Pesos: {data.salary} exclusive of performance incentive.
                                </Text>
                            </View>
                        }

                        { (data.employment_status === "AWOL" || data.employment_status === "Terminated")
                            ?
                            <View style={styles.section}>
                                <Text hyphenationCallback={(word: string) => [word]}>
                              
                                    For further verification regarding {data.gender === "Male" ? "his " : "her "}performance and other employment records, please feel free to reach us at {process.env.NEXT_PUBLIC_HR_CONTACT} or email us at {process.env.NEXT_PUBLIC_HR_EMAIL}.
                                </Text>
                            </View>
                            :
                            <View style={styles.section}>
                                <Text hyphenationCallback={(word: string) => [word]}>
                                    
                                    Should you need to verify any information or do background checking, please email us at {process.env.NEXT_PUBLIC_HR_EMAIL}.
                                </Text>
                            </View>
                        }

                        <View style={styles.section}>
                            <Text hyphenationCallback={(word: string) => [word]}>
                               
                                This certification is being issued upon the request of {data.gender === "Male" ? "Mr." : "Ms."} {data.last_name} {data.purpose === "whatever legal purpose it may serve" ? "for" : "in relation to"}{data.purpose !== "whatever legal purpose it may serve" && (data.gender === "Male" ? " his" : " her")}
                                {" " + data.purpose}.
                            </Text>
                        </View>
                    </>
                }

                <View style={styles.section}>
                    <Text>Given this {moment().format('Do [day of] MMMM YYYY')}.</Text>
                </View>
                
                <View style={styles.signature}>
                    <Text style={{...styles.bold,fontWeight:'bold',}}>{process.env.NEXT_PUBLIC_HR_ADMIN_SIGNATORY}</Text>
                    <Text style={{...styles.bold}}>{process.env.NEXT_PUBLIC_HR_ADMIN_POSITION}</Text>
                </View>
                <View
                    style={{
                        position: "absolute",
                        bottom: 15,
                        left: -72,
                     
                        width:750,
                        height: 20,
                        backgroundColor: "#0066FF",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-around",
                        paddingHorizontal: 30,
                    }}
                >
                    <Text style={{ color: "#FFFFFF", fontSize: 11 , lineHeight: 1,}}>
                        Telephone: {process.env.NEXT_PUBLIC_COMPANY_CONTACT} / {process.env.NEXT_PUBLIC_SECOND_COMPANY_CONTACT}
                    </Text>

                    <Text style={{ color: "#FFFFFF", fontSize: 11, lineHeight: 1, }}>
                        Email Address: {process.env.NEXT_PUBLIC_HR_EMAIL}
                    </Text>
                </View>
            </Page>
         )}
          {data.coe_format === "With Compensation" && (
            <Page size="LETTER" style={styles.pageWithCompen}>
                <View
                    style={{...styles.sectionCenter,paddingLeft:0 , marginLeft:-42}}
                >   
                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "flex-start",
                        }}
                    >
                        <Image
                            style={styles.image}
                            src="/images/photoline_header.png"
                        />
                        <View
                            style={{
                                flexDirection: "row",
                                marginLeft: 8,
                                height: 55,
                            }}
                        >
                            <View
                                style={{
                                    width: 1,
                                    backgroundColor: "#28669D",
                                    marginRight: 8,
                                }}
                            />

                            <View>
                                <Text
                                    style={{
                                        fontSize: 10,
                                        fontWeight: "bold",
                                        color: "#28669D",
                                    }}
                                >
                                    {process.env.NEXT_PUBLIC_COMPANY}
                                </Text>

                                <Text style={{ fontSize: 9, color: "#28669D" }}>
                                    {process.env.NEXT_PUBLIC_COMPANY_ADDRESS}
                                </Text>
                                <Text style={{ fontSize: 9, color: "#28669D" }}>
                                    {process.env.NEXT_PUBLIC_COMPANY_STREET}
                                </Text>
                                <Text style={{ fontSize: 8, color: "#28669D" }}>
                                    {process.env.NEXT_PUBLIC_COMPANY_CITY}
                                </Text>
                                <Text style={{ fontSize: 8, color: "#28669D" }}>
                                    {process.env.NEXT_PUBLIC_COMPANY_CITY1}
                                </Text> 
                            </View>
                        </View>
                    </View>
                </View>
                <View style={styles.section}>
                    <Text style={styles.withCompenTitle}>CERTIFICATE OF EMPLOYMENT AND COMPENSATION</Text>
                </View>

                { data.employee_status === "active" && <>

                    { data.coe_reason === "Certificate of Leave - Special"
                        ?
                        <>
                            <View style={styles.sectiontwo}>
                                <Text hyphenationCallback={(word: string) => [word]}>
                                    
                                    This is to certify that <Text style={{ fontWeight:'Bold'}}>{data.gender === "Male" ? "Mr." : "Ms."} {data.first_name + " " + data.middle_initial + data.last_name}</Text> will be on Vacation leave from {data.leave_from} to {data.leave_to+" "}
                                     for {data.gender === "Male" ? "his" : "her"} {data.purpose}.
                                </Text>
                            </View>
                        </>
                        :
                        <>
                            <View style={styles.sectiontwo}>
                                <Text hyphenationCallback={(word: string) => [word]}>
                
                                    This is to certify that <Text style={{ fontWeight:'Bold'}}>{data.gender === "Male" ? "Mr." : "Ms."} {data.first_name + " " + data.middle_initial + data.last_name}</Text> is an employee of <Text>{process.env.NEXT_PUBLIC_COMPANY}</Text> and presently holding a permanent appointment with the position of <Text >{data.current_position}</Text> since <Text >{data.date_of_stay}</Text>.
                                </Text>
                            </View> 
                        </>

                    }                    
                    { data.include_salary === "Yes" &&
                        <View style={styles.section}>
                            <Text hyphenationCallback={(word: string) => [word]}>
                               
                                {data.gender === "Male" ? "Mr." : "Ms."} {data.last_name} is receiving a monthly basic salary amounting to {data.salary} exclusive of performance incentive.
                            </Text>
                        </View>
                    }
                    <View style={styles.sectiontwo}>
                        <Text hyphenationCallback={(word: string) => [word]}>
                    
                            {data.gender === "Male" ? "His" : "Her"} present compensation are as follows:
                        </Text>
                    </View>
                     {/* <View style={styles.sectiontwo}>
                            <View style={{ flexDirection: 'row', marginBottom: 5 }}>
                                <Text style={{ width: 180 }}>{INDENT}Monthly Salary{"   "}</Text>
                                <Text > P{Number(data.current_salary).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2})}</Text>
                            </View>
                    </View>  */}
                    <View style={styles.sectiontwo}>
                        <Text hyphenationCallback={(word: string) => [word]}>
                            Furthermore, {data.gender === "Male" ? "he" : "she"} received the following additional renumeration and benefits, apart from {data.gender === "Male" ? "his" : "her"} monthly salary, during the twelve-month period.
                        </Text>
                    </View>
                   <View style={styles.sectiontwo}>
                        <View style={{ flexDirection: 'row', marginBottom: 5 }}>
                            <Text style={{ width: 180 }}>{INDENT}13th Month Pay</Text>
                            <Text>P _______________ </Text>
                        </View>
                        <View style={{ flexDirection: 'row', marginBottom: 5 }}>
                            <Text style={{ width: 180 }}>{INDENT}Vacation Leave 10 Days</Text>
                            <Text>P _______________ </Text>
                        </View>

                        <View style={{ flexDirection: 'row', marginBottom: 5 }}>
                            <Text style={{ width: 180 }}>{INDENT}Sick Leave 10 Days</Text>
                            <Text>P _______________ </Text>
                        </View>
                    </View>
                     <View style={styles.section}>
                        <Text hyphenationCallback={(word: string) => [word]}>
                            
                            This certification is being issued upon the request of {data.gender === "Male" ? "Mr." : "Ms."} {data.last_name} {data.purpose === "whatever legal purpose it may serve" ? "for" : "in relation to"}{data.purpose !== "whatever legal purpose it may serve" && (data.gender === "Male" ? " his" : " her")}
                            {" " + data.purpose}.
                        </Text>
                    </View>
                </>}

                { data.employee_status === "inactive" &&
                    <>
                        <View style={styles.section}>
                            <Text hyphenationCallback={(word: string) => [word]}>
                                {INDENT}
                                This is to certify that <Text style={{ fontWeight:'Bold'}}>{data.gender === "Male" ? "Mr." : "Ms."} {data.first_name + " " + data.middle_initial + data.last_name}</Text> was employed by <Text style={styles.bold}>{process.env.NEXT_PUBLIC_COMPANY}</Text> as {data.positions.length === 1 && <><Text style={styles.bold}>{data.current_position} from {data.date_of_stay}. </Text></>}
                            </Text>
                        </View>
                        
                        { data.positions.length > 1 &&
                            <View style={styles.positionSection}>
                                { data.positions.map((position: any, key: number) => (
                                        <Text key={key} style={styles.bold}>
                                            {INDENT}{position.position} from {position.date_start} to {position.date_end}
                                        </Text>
                                    ))
                                }
                            </View>
                        }

                        { data.include_salary === "Yes" &&
                            <View style={styles.section}>
                                <Text hyphenationCallback={(word: string) => [word]}>
                                    {INDENT}
                                    {data.gender === "Male" ? "Mr." : "Ms."} {data.last_name} is receiving a monthly basic salary amounting to Pesos: {data.salary} exclusive of performance incentive.
                                </Text>
                            </View>
                        }

                        { (data.employment_status === "AWOL" || data.employment_status === "Terminated")
                            ?
                            <View style={styles.section}>
                                <Text hyphenationCallback={(word: string) => [word]}>
                                    {INDENT}
                                    For further verification regarding {data.gender === "Male" ? "his " : "her "}performance and other employment records, please feel free to reach us at {process.env.NEXT_PUBLIC_HR_CONTACT} or email us at {process.env.NEXT_PUBLIC_HR_EMAIL}.
                                </Text>
                            </View>
                            :
                            <View style={styles.section}>
                                <Text hyphenationCallback={(word: string) => [word]}>
                                    {INDENT}
                                    Should you need to verify any information or do background checking, please email us at {process.env.NEXT_PUBLIC_HR_EMAIL}.
                                </Text>
                            </View>
                        }

                        <View style={{...styles.section,marginBottom:20}}>
                            <Text hyphenationCallback={(word: string) => [word]}>
                                {INDENT}
                                This certification is being issued upon the request of {data.gender === "Male" ? "Mr." : "Ms."} {data.last_name} {data.purpose === "whatever legal purpose it may serve" ? "for" : "in relation to"}{data.purpose !== "whatever legal purpose it may serve" && (data.gender === "Male" ? " his" : " her")}
                                {" " + data.purpose}.
                            </Text>
                        </View>
                    </>
                }

                <View style={styles.section}>
                    <Text>Given this {moment().format('Do [day of] MMMM YYYY')}.</Text>
                </View>
                <View style={{...styles.signature, marginTop:40}}>
                    <Text style={{...styles.bold, fontWeight:'Bold'}}>{process.env.NEXT_PUBLIC_HR_ADMIN_SIGNATORY}</Text>
                    <Text style={{...styles.bold, }}>{process.env.NEXT_PUBLIC_HR_ADMIN_POSITION}</Text>
                </View>
               
                <View
                    style={{
                        position: "absolute",
                        bottom: 15,
                        left: -72,
                     
                        width:750,
                        height: 20,
                        backgroundColor: "#0066FF",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-around",
                        paddingHorizontal: 30,
                    }}
                >
                    <Text style={{ color: "#FFFFFF", fontSize: 11 , lineHeight: 1,}}>
                        Telephone: {process.env.NEXT_PUBLIC_COMPANY_CONTACT} / {process.env.NEXT_PUBLIC_SECOND_COMPANY_CONTACT}
                    </Text>

                    <Text style={{ color: "#FFFFFF", fontSize: 11, lineHeight: 1, }}>
                        Email Address: {process.env.NEXT_PUBLIC_HR_EMAIL}
                    </Text>
                </View>
            </Page>
         )}
         
        </Document>
    </PDFViewer>
);
}

export default CoePDF;
