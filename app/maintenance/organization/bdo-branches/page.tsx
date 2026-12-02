import PageTitle from "@/components/common/PageTitle";
import BdoBranchesTableCard from "@/components/modules/maintenance/bdo-branches/BdoBranchesTableCard";

const Page = () => {
    return (
        <>
            <PageTitle
                title="BDO Branches"
            />

            <BdoBranchesTableCard/>
        </>
    );
};

export default Page;