/** Proces współpracy (en) – tłumaczenie z PL (src/data/content/proces-wspolpracy.tsx), 24.12.2026; strony nie było w oryginale. */
import { localizeCooperation } from "@/data/content/proces-wspolpracy";
import { pages } from "./pages";

export const procesWspolpracyView = localizeCooperation({
  contactUrl: pages.kontakt!.path,
  ui: {
    heroKicker: "Indoor Play Concept • The first step",
    heroTitle: "Your path to",
    heroTitleAccent: "your own project",
    heroLead:
      "Every investor starts from a different place. Choose the answer that best describes your situation. Explore the options and decide for yourself how you want to start working with IPC.",
    mapLabel: "Collaboration map • choose your path",
    reset: "Start again",
    startTitle: "I am an investor",
    startHint: "Click to begin",
    startHintActive: "Choose one of the paths below",
    step: "Step",
    stepStage: "What stage are you at?",
    stepBudget: "Do you already know how much you want to invest?",
    stepNeeds: "What best suits your needs?",
    stepExpressPlanner: "Start with IPC Planner 3D",
    stepExpressKit: "Now choose your build kit",
    openPlanner: "Open IPC Planner 3D",
    chosenPath: "Your chosen path",
    whatNext: "What next?",
    downloadPdf: "Download the PDF document",
    downloadingPdf: "Downloading PDF...",
    docReadyPlanner: "The document has been sent for download. You can now open IPC Planner 3D and start designing.",
    docReadyContact:
      "The document has been sent for download. Fill in the fields in the PDF, save the file and send it to IPC so that we can discuss the next steps together.",
    startDesigning: "Start designing",
    talkAboutProject: "Let’s talk about your project",
    pdfError: "The PDF document could not be downloaded. Please try again in a moment or write to us.",
    chooseAnother: "Choose another option",
    startOver: "Start from the beginning",
  },
  budget: {
    defined: { title: "I have a set budget", teaser: "I know how much I want to spend on the project." },
    estimate: { title: "I want to know the costs", teaser: "I need to find out how much my investment could cost." },
  },
  paths: {
    building: {
      title: "I have a building",
      intro:
        "You have a building or premises to which you hold legal title, and an initial vision of an indoor playground, trampoline park or Ninja zone. The decision to invest has already been made — now you are looking for a proven contractor you can entrust with the project.",
      needs: (
        <>
          <p>
            Now is the time to check how to make the best use of the space: matching the layout of zones and attractions to the
            building’s dimensions, height and technical constraints.
          </p>
          <p>
            <strong>Prepare the technical documentation of the building</strong> — floor plans, sections, dimensions and information about
            installations. It will help you develop a realistic concept and avoid planning solutions that cannot be built in this location.
          </p>
        </>
      ),
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "I want to develop an initial concept myself.",
          lead: "You have the space and your own vision, but before starting detailed arrangements you want to see how the attractions could fit into the building.",
          body: "You need a tool in which you can set the dimensions of the hall, arrange elements and compare different ideas without waiting for the first visualisations. IPC Planner 3D lets you create an initial 2D/3D layout, check the placement of attractions and see the approximate cost of elements. It is a starting point for further discussion with our team, not a finished construction design.",
          tasks: [
            "Prepare the dimensions and height of the space.",
            "Mark the most important constraints of the building.",
            "Try several layouts of attractions and save the chosen version.",
          ],
          cta: "Go to IPC Planner 3D",
        },
        "paid-design": {
          title: "Commissioned design",
          teaser: "I need specialists to prepare the design.",
          lead: "You have a building, but you do not want to select attractions and analyse the entire layout of the space on your own.",
          body: "You need a professionally prepared concept that takes into account the character of the venue, the expectations of its users, the available space and the budget. As part of paid design work, we can agree the scope, the number of versions, the deadlines and the rules for making changes. The details and price of the work are agreed individually before it begins.",
          tasks: [
            "Send us the floor plan and dimensions of the building.",
            "Specify the age groups, types of attractions and budget.",
            "Agree the scope and terms of the design with IPC.",
          ],
          cta: "Ask about a design",
        },
        "design-agreement": {
          title: "Design agreement",
          teaser: "I am ready to agree the formal terms of the design work.",
          lead: "You already have a specific space and have decided that you want to move from discussions to formally commissioning the design work.",
          body: "You need clearly described stages of collaboration: the scope of the design, deadlines, remuneration, input materials, the method of approving the concept and the rules for changes. A design agreement sets out the obligations of both parties and specifies what the work will deliver. We will clarify these terms together before signing.",
          tasks: [
            "Prepare the investor’s details and the location of the venue.",
            "Agree the scope and schedule of the documentation.",
            "Discuss the terms of the agreement with IPC.",
          ],
          cta: "Talk about the agreement",
        },
        video: {
          title: "Video call",
          teaser: "I want to discuss the building’s potential in an online meeting.",
          lead: "You have a building and questions that are best answered by going through the space together.",
          body: "You need a quick conversation about dimensions, height, available attractions, budget and the next stages. An online meeting will help establish what information is still needed, which options are worth considering and whether a site visit or further design work will be necessary.",
          tasks: ["Prepare a floor plan or photos of the venue.", "Write down your most important questions.", "Tell us your preferred date for the call."],
          cta: "Book a video call",
        },
        "site-paid": {
          title: "Commissioned site visit",
          teaser: "I need the venue to be inspected on site.",
          lead: "You have a building, but the floor plan and photos alone are not enough to assess its potential reliably.",
          body: "You need an on-site visit to discuss dimensions, access, structural obstacles and the conditions for the planned installation together. A commissioned site visit is a separate service, and we agree its scope, cost and date before travelling. It does not replace any required acceptance inspections or building surveys.",
          tasks: ["Provide the address and basic information about the building.", "Point out the issues that need to be checked.", "Agree the date and terms of the visit."],
          cta: "Ask about a site visit",
        },
      },
    },
    "no-building": {
      title: "I am looking for premises",
      intro:
        "You have already chosen premises or a building and are close to signing a lease or purchase agreement. The decision to invest is almost made. You know that preparing a design takes time and that later changes may generate additional costs — which is why you want to start planning early enough.",
      needs:
        "This is the right moment to check the documentation of the chosen premises: floor plans, heights, installations and technical constraints. It will allow you to assess how attractions can be arranged and prepare a concept based on the actual parameters of the building. Early arrangements will make further decisions easier and reduce the risk of costly corrections after signing the agreement.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "I want to check the layout of attractions in the chosen premises.",
          lead: "You have specific premises in mind and want to check possible arrangements of attractions before finalising the lease or purchase.",
          body: "You need to check how your assumptions fit the chosen premises. In IPC Planner 3D you can recreate the dimensions of the space, arrange attractions, compare versions and see the approximate cost of elements. This makes it easier to set priorities before you sign the agreement. The concept must then be verified against the documentation and technical conditions of the building.",
          tasks: [
            "Think about which attractions matter most.",
            "Enter the dimensions of the chosen premises and test the layout of attractions.",
            "Save the chosen version for further arrangements.",
          ],
          cta: "Start with IPC Planner 3D",
        },
        "paid-design": {
          title: "Commissioned design",
          teaser: "I want to commission a design for premises I plan to rent or buy.",
          lead: "You have chosen your premises and want to commission a concept before making any final commitments.",
          body: "A paid concept will allow us to establish the layout of zones, the selection of attractions and the scope of planned work for the specific premises. It is worth starting early enough: preparing the design and any corrections takes time, and changes may involve additional costs. We agree the scope, outcome and price of the work individually; the final solutions require verification of the building’s technical parameters.",
          tasks: ["Describe your planned customer group.", "Indicate the attractions you expect and your main priorities.", "Agree the scope of the initial concept."],
          cta: "Ask about a concept",
        },
        video: {
          title: "Video call",
          teaser: "I want to discuss the chosen premises before signing the agreement.",
          lead: "You are close to renting or buying premises and want to discuss their potential before making the final decision.",
          body: "During the video call we can discuss the floor plan of the chosen premises, their height, technical constraints, planned attractions and the schedule for preparing the design. We will establish what information is still worth checking before you sign the lease or purchase agreement. The call does not replace a technical assessment of the building.",
          tasks: [
            "Prepare a short description of your idea.",
            "Tell us the location and the planned investment amount.",
            "Prepare the floor plan, photos and available technical data of the premises.",
          ],
          cta: "Book an initial call",
        },
      },
    },
    modernization: {
      title: "Modernisation",
      intro: "You already run an entertainment venue or have an existing structure and want to rebuild it, refresh it or extend it with new attractions.",
      needs: "You need to assess the condition of the current equipment, the available space, the impact of the changes on the operation of the venue and the scope of any installation work.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "I want to plan the new attractions myself.",
          lead: "You already know your venue and have ideas for changes, but want to visualise them first.",
          body: "You need a simple way to prepare an initial layout of new elements and show your team what you plan to change. IPC Planner 3D lets you build a 2D/3D concept and an approximate list of elements. Before the modernisation is carried out, the compatibility, fixings and safety of the existing structure must be verified separately.",
          tasks: ["Collect the dimensions of the existing zone.", "Choose the elements to keep and to replace.", "Prepare a concept of the changes for consultation."],
          cta: "Open IPC Planner 3D",
        },
        "paid-design": {
          title: "Commissioned design",
          teaser: "I want IPC to prepare the modernisation design.",
          lead: "You are planning to rebuild or extend an existing structure and prefer to entrust the concept to specialists.",
          body: "You need a design of the changes that takes into account the current layout of the venue, the elements to be kept, new attractions and the intended scope of work. Based on the available documentation and your expectations, we will agree the scope of the paid work, its price and schedule. Additional verification of the condition, fixings and safety of the existing structure may be necessary before the work is carried out — the concept alone does not replace such an assessment.",
          tasks: [
            "Prepare photos, dimensions and the available documentation of the existing structure.",
            "Indicate the elements you want to keep, replace or add.",
            "Describe the expected result, the scope of changes and the approximate budget, if you know it.",
          ],
          cta: "Ask about a modernisation design",
        },
        video: {
          title: "Video call",
          teaser: "I want to discuss the rebuild with IPC online.",
          lead: "You know what you want to change, but need to talk about the scope and technical possibilities of the modernisation.",
          body: "During the video call we can look through photos, available drawings and a description of the problems together. We will establish whether the information is sufficient to prepare the next stage or whether additional measurements or an inspection of the venue are needed. A remote assessment does not replace the required technical inspections.",
          tasks: ["Prepare photos and dimensions of the zone.", "Indicate what should stay and what should be replaced.", "Describe the expected timing of the work."],
          cta: "Book a video call",
        },
        "site-opportunity": {
          title: "Site visit combined with another trip",
          teaser: "I can wait for an IPC visit during another trip.",
          lead: "You are planning a modernisation, but do not need an immediate on-site inspection and can be flexible about the date.",
          body: "If our team is carrying out work in your region, we can check whether the visits can be combined. Such a date depends on the actual schedule and is not guaranteed. Before agreeing it, we will confirm the scope of the inspection and any costs; this way you can decide whether it is worth waiting or whether a dedicated visit would be better.",
          tasks: ["Send us the location of the venue.", "Describe the scope of inspection you need.", "Tell us how flexible the modernisation date is."],
          cta: "Ask about a convenient date",
        },
        "site-paid": {
          title: "Commissioned site visit",
          teaser: "I need a specially arranged on-site visit.",
          lead: "Your modernisation requires an inspection of the existing structure, measurements or a consultation directly at the venue.",
          body: "You need to arrange a dedicated visit by IPC, independent of other projects. During the agreed inspection we can gather the information needed for further assessment of the planned changes and organisation of the work. We will agree the scope, date and cost of the visit before it is commissioned. Specialist assessments and acceptance inspections, if required, are arranged separately.",
          tasks: ["Provide the address of the venue and contact details.", "Send photos and a description of the existing equipment.", "Agree the priorities and a proposed date for the visit."],
          cta: "Commission a site visit",
        },
      },
    },
    research: {
      title: "Initial research",
      intro: "You are interested in investing in an entertainment space, but do not yet have a specific plan, building or budget.",
      needs: "To begin with, you need to see the possible types of attractions and understand what determines the scale and approximate cost of the project.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "I want to explore the possibilities and test my own ideas.",
          lead: "You are getting to know the industry and do not want to commit to a specific scope of investment yet.",
          body: "You need to explore freely what an indoor playground, trampoline park or Ninja zone could look like. IPC Planner 3D lets you experiment with the layout and see the approximate prices of elements. You can treat it as initial inspiration, with no need to order a design. Later, once your idea is clearer, it will be easier to move on to discussing a real investment.",
          tasks: ["Choose the type of venue you are interested in.", "Test sample layouts and attractions.", "Write down questions and ideas for the next stage."],
          cta: "Start your project",
        },
      },
    },
    express: {
      title: "Express collaboration path",
      intro:
        "Do you want to build an indoor playground, trampoline park or Ninja zone on even better terms? You create the design and organise the installation yourself, while IPC provides the materials, documentation and support. Together we reduce the cost of the project.",
      needs:
        "You do not have to declare a budget. Start with IPC Planner 3D and check your idea and the approximate prices. Then choose a complete set of materials for building it yourself. You take on some of the tasks, we provide the technical back-up and know-how — which means that collaboration between two independent partners can be much more cost-effective.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "I want to explore the possibilities and prepare the design myself.",
          lead: "You want to start without declaring a budget and decide for yourself what your investment should look like.",
          body: "In IPC Planner 3D you can enter the dimensions of the space, arrange attractions in a 2D/3D view and check the approximate cost of selected elements. This way you will prepare a concept that can be passed on to IPC as a starting point for agreeing a complete set of materials, documentation and the scope of support. You do not have to order a separate design at the very beginning.",
          tasks: [
            "Prepare the dimensions and basic information about the space.",
            "Arrange the attractions yourself and save the chosen version.",
            "Pass the design on to IPC when you are ready to order the materials.",
          ],
          cta: "Open IPC Planner 3D",
        },
        "express-kit": {
          title: "Complete self-build kit",
          teaser: "I want to order materials, documentation and installation support from IPC.",
          lead: "We join forces: you plan and organise the installation yourself, and IPC provides the materials and support. This division of tasks can significantly reduce the cost of the entire project.",
          body: "You receive a complete set of materials with full documentation, and an online coordinator supports you during the installation. If necessary, you can additionally order an on-site visit by a specialist. We offer attractive purchase terms, and Dealers are offered individually negotiated terms of collaboration. You do not have to declare a budget. The final price depends on the chosen kit and the agreed terms.",
          tasks: [
            "Send us your design from IPC Planner 3D or describe the planned structure.",
            "Indicate the place of delivery and the scope of materials needed.",
            "Agree the documentation, the online coordinator’s support and any on-site visits.",
          ],
          cta: "Start your project",
        },
      },
    },
  },
});
