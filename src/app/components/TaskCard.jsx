// import { CircleDollar } from "@gravity-ui/icons";
import { Button, Card, CloseButton } from "@heroui/react";

const TaskCard = ({ work }) => {
    console.log(work);

    return (
        <div>
            <Card variant="Tertiary" className="w-full items-stretch md:flex-row  border-2  rounded-2xl p-3.5">
                <div className="relative h-[140px] w-full shrink-0 overflow-hidden rounded-2xl sm:h-[120px] sm:w-[120px] p-4 ">
                    {/* <img
                        alt="Cherries"
                        className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover select-none"
                        loading="lazy"
                        src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/cherries.jpeg"
                    /> */}
                </div>
                <div className="flex flex-1 flex-col gap-3">
                    <Card.Header className="gap-1">
                        <Card.Title className="pr-8 font-bold">{work.title}</Card.Title>
                        <Card.Description className="font-extralight">
                            {work.description}
                        </Card.Description>
                        <CloseButton aria-label="Close banner" className="absolute top-3 right-3" />
                    </Card.Header>
                    <Card.Footer className="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-foreground">Only 10 spots</span>
                            <span className="text-xs text-muted">Submission ends Oct 10.</span>
                        </div>
                        <Button className="w-full sm:w-auto">Apply Now</Button>
                    </Card.Footer>
                </div>
            </Card>


        </div>
    );
};

export default TaskCard;