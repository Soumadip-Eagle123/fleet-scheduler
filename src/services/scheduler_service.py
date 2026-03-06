def choose_vehicle(job, vehicles):

    eligible = []

    for v in vehicles:

        if v.capacity >= job.required_capacity:

            if v.health_score > 40:

                eligible.append(v)

    if len(eligible) == 0:
        return None

    eligible.sort(
        key=lambda x: (x.health_score, x.capacity),
        reverse=True
    )

    return eligible[0]