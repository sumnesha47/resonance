import { OrganizationList } from "@clerk/nextjs"

const OrgSelectionPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <OrganizationList
        afterCreateOrganizationUrl="/"
        afterSelectOrganizationUrl="/"
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "shadow-lg",
          },
        }}
        hidePersonal
      />
    </div>
  )
}

export default OrgSelectionPage
