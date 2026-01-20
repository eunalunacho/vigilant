
#ifndef CLASSIFY_H
#define CLASSIFY_H

int decision_tree(float post_lin_max, float acc_skewness, float acc_max, float gyro_skewness, float gyro_kurtosis, float acc_kurtosis, float post_gyro_max) {
    int class_label = -1;

    if (post_lin_max <= 0.06) {
        if (post_lin_max <= -0.25) {
            if (acc_skewness <= 0.60) {
                class_label = 0;
                return class_label;
            } else {
                if (acc_max <= 0.04) {
                    class_label = 0;
                    return class_label;
                } else {
                    class_label = 1;
                    return class_label;
                }
            }
        } else {
            if (gyro_skewness <= -0.35) {
                if (gyro_kurtosis <= -0.85) {
                    class_label = 0;
                    return class_label;
                } else {
                    class_label = 0;
                    return class_label;
                }
            } else {
                if (acc_skewness <= -0.21) {
                    if (gyro_skewness <= 0.67) {
                        class_label = 0;
                        return class_label;
                    } else {
                        class_label = 1;
                        return class_label;
                    }
                } else {
                    if (acc_kurtosis <= 2.04) {
                        class_label = 1;
                        return class_label;
                    } else {
                        class_label = 0;
                        return class_label;
                    }
                }
            }
        }
    } else {
        if (acc_kurtosis <= -0.42) {
            class_label = 0;
            return class_label;
        } else {
            if (acc_max <= 0.25) {
                if (post_gyro_max <= -0.04) {
                    if (acc_kurtosis <= -0.01) {
                        class_label = 0;
                        return class_label;
                    } else {
                        class_label = 1;
                        return class_label;
                    }
                } else {
                    if (gyro_skewness <= 0.19) {
                        class_label = 1;
                        return class_label;
                    } else {
                        class_label = 1;
                        return class_label;
                    }
                }
            } else {
                if (post_gyro_max <= -0.47) {
                    class_label = 1;
                    return class_label;
                } else {
                    if (acc_skewness <= 0.17) {
                        class_label = 1;
                        return class_label;
                    } else {
                        class_label = 1;
                        return class_label;
                    }
                }
            }
        }
    }
}

#endif // DECISION_TREE_H
