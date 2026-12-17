import Geschäftsbedingungen from "./Geschäftsbedingungen"
import { Text, Card} from "@mantine/core"
import CONTACT from "./contactInfo"

function Impressum() {

    return (<div>
         <Card
      shadow="sm"
      padding="xl"
    >
        <div>
            <Text mt="xs" color="dimmed"> <h1>Impressum</h1></Text>
        <Text mt="xs" color="dimmed" size="sm">
        <div>
      <p>{CONTACT.name}</p>
      <p>Geschäftsführer Albert Stahuber</p>
      <p>Address: {CONTACT.address}</p>
      <p>Email: <a href={CONTACT.emailHref}>{CONTACT.email}</a></p>
      <p>Telefon: <a href={CONTACT.phoneHref}>{CONTACT.phone}</a></p>
      <p>Webseite: <a href={CONTACT.website} target="_blank" rel="noopener noreferrer">{CONTACT.websiteLabel}</a></p>
      <p>Öffnungszeiten:</p>
      <ul>
        {CONTACT.openingHours.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <p>UST-ID: DE245901134 </p>
    </div>
            </Text>
        </div>
        </Card>

        <Geschäftsbedingungen/>
</div>)
}

export default Impressum
