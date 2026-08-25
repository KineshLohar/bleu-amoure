import {revalidateTag} from "next/cache";
import {
  type NextRequest,
  NextResponse,
} from "next/server";
import {parseBody} from "next-sanity/webhook";

type SanityWebhookPayload = {
  _id?: string;
  _type?: string;
  slug?: string;
};

export async function POST(
  request: NextRequest,
) {
  const secret =
    process.env.SANITY_REVALIDATE_SECRET;

  if (!secret) {
    return NextResponse.json(
      {
        message:
          "Missing SANITY_REVALIDATE_SECRET",
      },
      {
        status: 500,
      },
    );
  }

  try {
    const {
      isValidSignature,
      body,
    } =
      await parseBody<SanityWebhookPayload>(
        request,
        secret,
        true,
      );

    if (!isValidSignature) {
      return NextResponse.json(
        {
          message: "Invalid signature",
        },
        {
          status: 401,
        },
      );
    }

    if (!body?._type) {
      return NextResponse.json(
        {
          message:
            "Missing document type",
        },
        {
          status: 400,
        },
      );
    }

    if (body._type === "journal") {
      revalidateTag(
        "journals",
        "max",
      );

      if (body.slug) {
        revalidateTag(
          `journal:${body.slug}`,
          "max",
        );
      }
    }

    return NextResponse.json({
      revalidated: true,
      type: body._type,
      slug: body.slug ?? null,
    });
  } catch (error) {
    console.error(
      "Sanity revalidation error:",
      error,
    );

    return NextResponse.json(
      {
        message:
          "Revalidation failed",
      },
      {
        status: 500,
      },
    );
  }
}